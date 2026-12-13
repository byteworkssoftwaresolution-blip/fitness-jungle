import { db } from "@/lib/db";
import { services } from "@/db/schema";
import { asc } from "drizzle-orm";
import ServicesEditor from "./services-editor";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const rows = await db.select().from(services).orderBy(asc(services.sortOrder));
  return <ServicesEditor initial={rows} />;
}