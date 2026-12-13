"use server";

import { getSession } from "@/lib/session";

export async function checkIsAdmin() {
  const session = await getSession();
  const adminEmail = process.env.ADMIN_EMAIL;
  return !!(session?.user && adminEmail && session.user.email === adminEmail);
}