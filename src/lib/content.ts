import "server-only";
import { db } from "./db";
import { plans, services, siteSettings, cafeItems } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getVisiblePlans() {
  return db.select().from(plans).where(eq(plans.visible, true)).orderBy(asc(plans.sortOrder));
}

export async function getVisibleServices() {
  return db.select().from(services).where(eq(services.visible, true)).orderBy(asc(services.sortOrder));
}

export async function getSiteSettings() {
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.id, "main"));
  return row ?? null;
}

export async function getAvailableCafeItems() {
  return db
    .select()
    .from(cafeItems)
    .where(eq(cafeItems.available, true))
    .orderBy(asc(cafeItems.sortOrder), asc(cafeItems.name));
}