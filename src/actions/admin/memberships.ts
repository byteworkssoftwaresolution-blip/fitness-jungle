"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { memberships } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin";

export async function approveMembership(id: string) {
  await requireAdmin();
  await db.update(memberships).set({ active: true }).where(eq(memberships.id, id));
  revalidatePath("/admin/memberships");
  revalidatePath("/membership");
  return { ok: true as const };
}

export async function deleteMembership(id: string) {
  await requireAdmin();
  await db.delete(memberships).where(eq(memberships.id, id));
  revalidatePath("/admin/memberships");
  return { ok: true as const };
}