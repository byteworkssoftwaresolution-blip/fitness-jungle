import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import { db } from "@/lib/db";
import { memberships } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "My Account",
  description: `Your ${siteConfig.name} membership.`,
  robots: { index: false, follow: false },
};

export default async function MembershipPage() {
  const user = await requireUser();

  const [active] = await db
    .select()
    .from(memberships)
    .where(eq(memberships.userId, user.id))
    .orderBy(desc(memberships.createdAt))
    .limit(1);

  return (
    <main className="min-h-screen px-4 md:px-14 py-16 md:py-32 max-w-3xl mx-auto">
      
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent-lime transition mb-8">
        <span>←</span> Back to Home
      </Link>

      <div className="mb-12">
        <h1 className="font-display text-4xl md:text-6xl mb-2">My Account</h1>
        <p className="text-foreground-muted">Welcome, {user.name}</p>
      </div>

      <section className="rounded-3xl border border-border-subtle bg-background-elevated p-8">
        <h2 className="font-display text-2xl mb-6">Membership Status</h2>
        {active && active.active ? (
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-border-subtle/50">
              <span className="text-foreground-muted">Plan</span>
              <span className="font-semibold text-accent-lime">{active.plan}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-border-subtle/50">
              <span className="text-foreground-muted">Status</span>
              <span className="text-accent-lime font-medium">Active</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-foreground-muted">Valid until</span>
              <span>{new Date(active.endsAt).toLocaleDateString("en-IN", { dateStyle: "long" })}</span>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-foreground-muted mb-6">You don&apos;t have an active membership yet.</p>
            <Link href="/#pricing" className="inline-block rounded-full bg-accent-lime text-background font-semibold px-6 py-3 hover:bg-accent-lime-soft transition">
              See Plans
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}