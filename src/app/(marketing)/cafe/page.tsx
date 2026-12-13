import type { Metadata } from "next";
import { db } from "@/lib/db";
import { cafeItems, cafeCategories, cafeItemVariants } from "@/db/schema";
import { eq, asc, inArray } from "drizzle-orm";
import { siteConfig } from "@/lib/seo";
import CafePageClient from "./page-client";

export const metadata: Metadata = {
  title: "Zavian's Kitchen | Fitness Jungle",
  description: "Protein pancakes, chickpea chilla, and clean nutrition. Order for pickup at Fitness Jungle.",
  alternates: { canonical: `${siteConfig.url}/cafe` },
};

export const revalidate = 60;

export default async function CafePage() {
  const rawItems = await db
    .select()
    .from(cafeItems)
    .where(eq(cafeItems.available, true))
    .orderBy(asc(cafeItems.sortOrder), asc(cafeItems.name));

  const categories = await db
    .select()
    .from(cafeCategories)
    .orderBy(asc(cafeCategories.sortOrder));

  const itemIds = rawItems.map(i => i.id);
  const variants = itemIds.length > 0 
    ? await db.select().from(cafeItemVariants).where(inArray(cafeItemVariants.itemId, itemIds)).orderBy(asc(cafeItemVariants.sortOrder))
    : [];

  const items = rawItems.map(item => ({
    ...item,
    variants: variants.filter(v => v.itemId === item.id)
  }));

  return <CafePageClient initialItems={items} categories={categories} />;
}