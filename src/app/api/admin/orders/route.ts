import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isAdmin } from "@/lib/admin";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  // 1. Rate Limit by IP (max 20 updates per minute)
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  const limiter = rateLimit(ip, 20, 60000);
  
  if (!limiter.success) {
    return NextResponse.json({ error: "Too many requests. Please wait." }, { status: 429 });
  }

  // 2. Check Admin Auth
  const admin = await isAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { orderId, status } = await req.json();
  const validStatuses = ["pending", "preparing", "ready", "completed", "cancelled"];
  
  if (!validStatuses.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  await db.update(orders).set({ status }).where(eq(orders.id, orderId));
  return NextResponse.json({ success: true });
}