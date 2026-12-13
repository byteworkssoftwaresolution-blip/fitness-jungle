import { db } from "@/lib/db";
import { plans } from "@/db/schema";
import { asc } from "drizzle-orm";
import PlansEditor from "./plans-editor";

export const dynamic = "force-dynamic";

export default async function AdminPlansPage() {
  const rows = await db.select().from(plans).orderBy(asc(plans.sortOrder));
  return <PlansEditor initial={rows} />;
}