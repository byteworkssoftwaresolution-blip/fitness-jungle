import { NextResponse } from "next/server";
import { requestMembership } from "@/actions/membership";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const res = await requestMembership(body.planName, body.phone, body.notes);
    
    if (!res.ok) {
      return NextResponse.json({ error: res.error }, { status: 400 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}   