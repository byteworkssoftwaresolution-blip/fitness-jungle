import { db } from "@/lib/db";
import { gallery } from "@/db/schema";
import { asc } from "drizzle-orm";
import GalleryEditor from "./gallery-editor";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const rows = await db.select().from(gallery).orderBy(asc(gallery.sortOrder));
  return <GalleryEditor initial={rows} />;
}