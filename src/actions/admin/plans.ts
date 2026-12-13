"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { plans } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin";

const planUpdateSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(60),
  priceCents: z.number().int().min(0).max(100000000),
  period: z.enum(["mo", "yr"]),
  features: z.array(z.string().min(1).max(120)).max(15),
  accent: z.boolean(),
  visible: z.boolean(),
});

const planCreateSchema = z.object({
  name: z.string().min(1).max(60),
  priceCents: z.number().int().min(0).max(100000000),
  period: z.enum(["mo", "yr"]),
  features: z.array(z.string().min(1).max(120)).max(15),
  accent: z.boolean(),
  visible: z.boolean(),
});

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36);
}

export async function updatePlan(raw: unknown) {
  await requireAdmin();
  const parsed = planUpdateSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, error: "Invalid input" };
  const { id, ...rest } = parsed.data;
  await db.update(plans).set({ ...rest, updatedAt: new Date() }).where(eq(plans.id, id));
  revalidatePath("/");
  revalidatePath("/admin/plans");
  return { ok: true as const };
}

export async function createPlan(raw: unknown) {
  await requireAdmin();
  const parsed = planCreateSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, error: "Invalid input" };
  const [maxRow] = await db.select({ max: sql<number>`coalesce(max(${plans.sortOrder}), 0)` }).from(plans);
  await db.insert(plans).values({
    ...parsed.data,
    slug: slugify(parsed.data.name),
    sortOrder: (maxRow?.max ?? 0) + 1,
  });
  revalidatePath("/");
  revalidatePath("/admin/plans");
  return { ok: true as const };
}

export async function deletePlan(id: string) {
  await requireAdmin();
  if (typeof id !== "string") return { ok: false as const, error: "Invalid id" };
  await db.delete(plans).where(eq(plans.id, id));
  revalidatePath("/");
  revalidatePath("/admin/plans");
  return { ok: true as const };
}