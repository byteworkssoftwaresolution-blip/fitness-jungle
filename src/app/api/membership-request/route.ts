import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { memberships } from "@/db/schema";
import { getAuth } from "@/lib/auth";
import { headers } from "next/headers";

export async function POST(req: Request) {
  try {
    const session = await getAuth().api.getSession({ headers: await headers() });
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { planName } = await req.json();

    const now = new Date();
    const endsAt = new Date(now.getTime());
    endsAt.setMonth(endsAt.getMonth() + 1); // 1 month validity

    await db.insert(memberships).values({
      userId: session.user.id,
      plan: planName,
      startsAt: now,
      endsAt: endsAt,
      active: false, // Admin must approve this in /admin/memberships
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Membership request error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}