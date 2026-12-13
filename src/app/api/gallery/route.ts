import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { gallery } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET() {
  try {
    const images = await db
      .select()
      .from(gallery)
      .where(eq(gallery.visible, true))
      .orderBy(asc(gallery.sortOrder));
    return NextResponse.json(images);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}