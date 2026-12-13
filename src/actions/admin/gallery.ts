"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { gallery } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin";

const createSchema = z.object({
  imageUrl: z.string().default(""),
  altText: z.string().max(120).default("Gallery image"),
  visible: z.boolean().default(true),
});

const updateSchema = z.object({
  id: z.string().uuid(),
  imageUrl: z.string().min(1, "Image is required"),
  altText: z.string().max(120),
  visible: z.boolean(),
});

// Explicit return types to fix TypeScript
export async function updateGalleryImage(raw: unknown): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  const parsed = updateSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Please upload an image first." };
  const { id, ...rest } = parsed.data;
  await db.update(gallery).set(rest).where(eq(gallery.id, id));
  revalidatePath("/");
  revalidatePath("/admin/gallery");
  return { ok: true };
}

export async function createGalleryImage(raw: unknown): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  const parsed = createSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Invalid data." };
  const [maxRow] = await db.select({ max: sql<number>`coalesce(max(${gallery.sortOrder}), 0)` }).from(gallery);
  await db.insert(gallery).values({ ...parsed.data, sortOrder: (maxRow?.max ?? 0) + 1 });
  revalidatePath("/");
  revalidatePath("/admin/gallery");
  return { ok: true };
}

export async function deleteGalleryImage(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  await db.delete(gallery).where(eq(gallery.id, id));
  revalidatePath("/");
  revalidatePath("/admin/gallery");
  return { ok: true };
}