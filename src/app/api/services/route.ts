import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { services } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db
      .select()
      .from(services)
      .where(eq(services.visible, true))
      .orderBy(asc(services.sortOrder));
    return NextResponse.json(list);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}