"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { cafeItems, cafeItemVariants, orders, orderItems } from "@/db/schema";
import { inArray } from "drizzle-orm";
import { rateLimit } from "@/lib/rate-limit";
import { headers } from "next/headers";

const orderSchema = z.object({
  guestName: z.string().min(2).max(80),
  guestEmail: z.string().email().max(120),
  guestPhone: z.string().min(10).max(20),
  notes: z.string().max(500).optional().default(""),
  items: z.array(z.object({
    itemId: z.string().uuid(),
    variantId: z.string().uuid().nullable().optional(),
    quantity: z.number().int().min(1).max(20),
  })).min(1).max(30),
});

export async function createCafeOrder(raw: unknown) {
  const ip = (await headers()).get("x-forwarded-for") || "unknown";
  const limiter = rateLimit(`cafe-order-${ip}`, 5, 60000);
  if (!limiter.success) return { ok: false as const, error: "Too many attempts. Please wait." };

  const parsed = orderSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, error: "Invalid order details." };
  const input = parsed.data;

  const uniqueItemIds = Array.from(new Set(input.items.map(i => i.itemId)));
  const dbItems = await db.select().from(cafeItems).where(inArray(cafeItems.id, uniqueItemIds));
  
  const uniqueVariantIds = Array.from(new Set(input.items.map(i => i.variantId).filter(Boolean))) as string[];
  const dbVariants = uniqueVariantIds.length > 0 
    ? await db.select().from(cafeItemVariants).where(inArray(cafeItemVariants.id, uniqueVariantIds))
    : [];

  if (dbItems.length !== uniqueItemIds.length) return { ok: false as const, error: "Some items are no longer available." };
  if (uniqueVariantIds.length !== dbVariants.length) return { ok: false as const, error: "Some variants are invalid." };

  let subtotal = 0;
  const lineItems = [];

  for (const line of input.items) {
    const item = dbItems.find(i => i.id === line.itemId);
    if (!item || !item.available) return { ok: false as const, error: `${item?.name || 'Item'} is unavailable.` };

    let unitPrice = item.priceCents;
    if (line.variantId) {
      const variant = dbVariants.find(v => v.id === line.variantId);
      if (!variant) return { ok: false as const, error: "Variant not found." };
      unitPrice = variant.priceCents;
    }

    const lineTotal = unitPrice * line.quantity;
    subtotal += lineTotal;
    lineItems.push({
      itemId: item.id,
      variantId: line.variantId || null,
      quantity: line.quantity,
      unitPriceCents: unitPrice,
      lineTotalCents: lineTotal,
    });
  }

  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const [created] = await db.insert(orders).values({
    guestName: input.guestName,
    guestEmail: input.guestEmail,
    guestPhone: input.guestPhone,
    notes: input.notes,
    status: "pending",
    subtotalCents: subtotal,
    taxCents: tax,
    totalCents: total,
  }).returning({ id: orders.id });

  if (!created) return { ok: false as const, error: "Could not create order." };

  await db.insert(orderItems).values(
    lineItems.map(li => ({
      orderId: created.id,
      ...li
    }))
  );

  return { ok: true as const, orderId: created.id, totalCents: total };
}