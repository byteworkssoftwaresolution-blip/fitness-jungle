"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { cafeItems, cafeCategories, cafeItemVariants } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin";

// --- CATEGORY ACTIONS ---
export async function createCategory(name: string): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  if (!name || name.trim().length === 0) return { ok: false, error: "Name required" };
  try {
    const [maxRow] = await db.select({ max: sql<number>`coalesce(max(${cafeCategories.sortOrder}), 0)` }).from(cafeCategories);
    await db.insert(cafeCategories).values({ name: name.trim(), sortOrder: (maxRow?.max ?? 0) + 1 });
    revalidatePath("/cafe");
    revalidatePath("/admin/cafe");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: "Category already exists or failed to save." };
  }
}

export async function deleteCategory(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  try {
    await db.delete(cafeCategories).where(eq(cafeCategories.id, id));
    revalidatePath("/cafe");
    revalidatePath("/admin/cafe");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: "Failed to delete category." };
  }
}

// --- ITEM ACTIONS ---
const variantSchema = z.object({
  name: z.string().min(1).max(50),
  priceCents: z.number().int().min(0),
});

const baseSchema = {
  name: z.string().min(1).max(80),
  description: z.string().max(400),
  priceCents: z.number().int().min(0).max(10000000),
  categoryId: z.string().uuid().nullable().optional(),
  available: z.boolean(),
  imageUrl: z.string().max(500).nullable().optional(),
  variants: z.array(variantSchema).max(10).optional().default([]),
};

const updateSchema = z.object({ id: z.string().uuid(), ...baseSchema });
const createSchema = z.object(baseSchema);

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36);
}

export async function updateCafeItem(raw: unknown): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  const parsed = updateSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Invalid input" };
  
  const { id, variants, ...rest } = parsed.data;
  
  try {
    // 1. Update item
    await db.update(cafeItems).set(rest).where(eq(cafeItems.id, id));
    
    // 2. Delete all existing variants
    await db.delete(cafeItemVariants).where(eq(cafeItemVariants.itemId, id));
    
    // 3. Insert new variants
    if (variants && variants.length > 0) {
      await db.insert(cafeItemVariants).values(
        variants.map((v, i) => ({
          itemId: id,
          name: v.name,
          priceCents: v.priceCents,
          sortOrder: i,
        }))
      );
    }
    
    revalidatePath("/cafe");
    revalidatePath("/admin/cafe");
    return { ok: true };
  } catch (err) {
    console.error("Update Error:", err);
    return { ok: false, error: "Failed to update item." };
  }
}

export async function createCafeItem(raw: unknown): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  const parsed = createSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Invalid input" };
  
  const { variants, ...rest } = parsed.data;
  
  try {
    const [maxRow] = await db.select({ max: sql<number>`coalesce(max(${cafeItems.sortOrder}), 0)` }).from(cafeItems);
    
    // 1. Insert item
    const [newItem] = await db.insert(cafeItems).values({
      ...rest,
      slug: slugify(rest.name),
      sortOrder: (maxRow?.max ?? 0) + 1,
    }).returning({ id: cafeItems.id });
    
    // 2. Insert variants
    if (variants && variants.length > 0) {
      await db.insert(cafeItemVariants).values(
        variants.map((v, i) => ({
          itemId: newItem.id,
          name: v.name,
          priceCents: v.priceCents,
          sortOrder: i,
        }))
      );
    }
    
    revalidatePath("/cafe");
    revalidatePath("/admin/cafe");
    return { ok: true };
  } catch (err) {
    console.error("Create Error:", err);
    return { ok: false, error: "Failed to create item." };
  }
}

export async function deleteCafeItem(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  if (typeof id !== "string") return { ok: false, error: "Invalid id" };
  try {
    await db.delete(cafeItems).where(eq(cafeItems.id, id));
    revalidatePath("/cafe");
    revalidatePath("/admin/cafe");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: "Failed to delete item. It might be part of an existing order." };
  }
}