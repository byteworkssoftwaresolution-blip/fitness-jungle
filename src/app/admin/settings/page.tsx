import { db } from "@/lib/db";
import { siteSettings } from "@/db/schema";
import { eq } from "drizzle-orm";
import SettingsEditor from "./settings-editor";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.id, "main"));
  return <SettingsEditor initial={row} />;
}