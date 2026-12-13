import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { memberships } from "@/db/schema";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { planName, phone, notes } = await req.json();

    // Create a pending membership (active: false)
    // The admin will toggle it to active in /admin/memberships
    const now = new Date();
    const endsAt = new Date(now.setMonth(now.getMonth() + 1)); // 1 month from now

    await db.insert(memberships).values({
      userId: session.user.id,
      plan: planName,
      startsAt: new Date(),
      endsAt: endsAt,
      active: false, // Admin must approve
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Membership request error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}