import { db } from "@/lib/db";
import { cafeItems, cafeCategories, cafeItemVariants } from "@/db/schema";
import { asc } from "drizzle-orm";
import CafeEditor from "./cafe-editor";

export default async function AdminCafePage() {
  const rawItems = await db.select().from(cafeItems).orderBy(asc(cafeItems.sortOrder));
  const categories = await db.select().from(cafeCategories).orderBy(asc(cafeCategories.sortOrder));
  const allVariants = await db.select().from(cafeItemVariants).orderBy(asc(cafeItemVariants.sortOrder));

  const items = rawItems.map(item => ({
    ...item,
    variants: allVariants
      .filter(v => v.itemId === item.id)
      .map(v => ({ name: v.name, priceCents: v.priceCents }))
  }));

  return <CafeEditor initial={items} categories={categories} />;
}