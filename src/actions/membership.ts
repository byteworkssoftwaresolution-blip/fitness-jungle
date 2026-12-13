"use server";

import { db } from "@/lib/db";
import { memberships, user } from "@/db/schema";
import { getSession } from "@/lib/session";
import { eq, desc } from "drizzle-orm";

export async function requestMembership(planName: string, phone: string, notes: string) {
  const session = await getSession();
  if (!session?.user) return { ok: false as const, error: "Not logged in" };

  // 1. Save the request to the database as an inactive membership
  const startsAt = new Date();
  const endsAt = new Date();
  endsAt.setDate(endsAt.getDate() + 30);

  await db.insert(memberships).values({
    userId: session.user.id,
    plan: planName,
    startsAt,
    endsAt,
    active: false, // Admin will activate it later
  });

  // 2. Send email to Admin via Brevo (if configured)
  const apiKey = process.env.BREVO_API_KEY;
  const fromEmail = process.env.BREVO_FROM_EMAIL;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (apiKey && fromEmail && adminEmail) {
    try {
      await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "accept": "application/json",
          "api-key": apiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: { name: "Fitness Jungle", email: fromEmail },
          to: [{ email: adminEmail }],
          subject: `New Membership Request: ${planName}`,
          htmlContent: `
            <h2>New Membership Request</h2>
            <p><strong>Name:</strong> ${session.user.name}</p>
            <p><strong>Email:</strong> ${session.user.email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Plan:</strong> ${planName}</p>
            <p><strong>Notes:</strong> ${notes}</p>
          `,
        }),
      });
    } catch (e) {
      console.error("Failed to send admin email", e);
    }
  }

  return { ok: true as const };
}