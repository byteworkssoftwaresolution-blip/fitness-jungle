"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { siteSettings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin";

const settingsSchema = z.object({
  phone: z.string().max(100),
  email: z.string().max(150),
  address: z.string().max(300),
  mapsUrl: z.string().max(500),
  instagram: z.string().max(200),
  facebook: z.string().max(200),
  whatsapp: z.string().max(30),
  heroTitle: z.string().max(120),
  heroSubtitle: z.string().max(300),
  contactInfo: z.string().max(1000), // NEW FIELD
});

export type SettingsInput = z.infer<typeof settingsSchema>;

export async function updateSettings(raw: unknown) {
  await requireAdmin();
  const parsed = settingsSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, error: "Invalid input" };
  await db
    .update(siteSettings)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(siteSettings.id, "main"));
  revalidatePath("/");
  revalidatePath("/admin/settings");
  return { ok: true as const };
}