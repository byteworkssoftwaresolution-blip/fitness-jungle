"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { services } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin";

const ICONS = ["dumbbell", "bike", "flame", "apple", "user", "activity", "yoga", "music"] as const;

const baseSchema = {
  name: z.string().min(1).max(60),
  description: z.string().max(300),
  icon: z.enum(ICONS),
  visible: z.boolean(),
  imageUrl: z.string().max(500).nullable().optional(),
};

const updateSchema = z.object({ id: z.string().uuid(), ...baseSchema });
const createSchema = z.object(baseSchema);

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36);
}

export async function updateService(raw: unknown) {
  await requireAdmin();
  const parsed = updateSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, error: "Invalid input" };
  const { id, ...rest } = parsed.data;
  await db.update(services).set({ ...rest, updatedAt: new Date() }).where(eq(services.id, id));
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { ok: true as const };
}

export async function createService(raw: unknown) {
  await requireAdmin();
  const parsed = createSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, error: "Invalid input" };
  const [maxRow] = await db
    .select({ max: sql<number>`coalesce(max(${services.sortOrder}), 0)` })
    .from(services);
  await db.insert(services).values({
    ...parsed.data,
    slug: slugify(parsed.data.name),
    sortOrder: (maxRow?.max ?? 0) + 1,
  });
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { ok: true as const };
}

export async function deleteService(id: string) {
  await requireAdmin();
  if (typeof id !== "string") return { ok: false as const, error: "Invalid id" };
  await db.delete(services).where(eq(services.id, id));
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { ok: true as const };
}