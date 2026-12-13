import "server-only";
import { getSession } from "./session";

export async function requireAdmin() {
  const session = await getSession();
  const adminEmail = process.env.ADMIN_EMAIL;
  
  if (!session?.user || !adminEmail || session.user.email !== adminEmail) {
    throw new Error("Unauthorized");
  }
  return session.user;
}

export async function isAdmin() {
  const session = await getSession();
  const adminEmail = process.env.ADMIN_EMAIL;
  return !!(session?.user && adminEmail && session.user.email === adminEmail);
}