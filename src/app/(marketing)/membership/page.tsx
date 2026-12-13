import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import { db } from "@/lib/db";
import { memberships } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { siteConfig } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Membership",
  description: `Your ${siteConfig.name} membership and training plan.`,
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
    <main className="min-h-screen px-4 md:px-14 py-16 max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">Welcome, {user.name}</h1>
      <p className="text-foreground-muted mb-12">{user.email}</p>

      <section className="rounded-3xl border border-border-subtle bg-background-elevated p-6 md:p-8">
        <h2 className="text-xl font-semibold mb-4">Membership Status</h2>
        {active && active.active ? (
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center border-b border-border-subtle/50 pb-2">
              <span className="text-foreground-muted">Plan</span>
              <span className="font-medium text-foreground">{active.plan}</span>
            </div>
            <div className="flex justify-between items-center border-b border-border-subtle/50 pb-2">
              <span className="text-foreground-muted">Valid until</span>
              <span className="font-medium text-foreground">{new Date(active.endsAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <p className="text-accent-lime font-semibold pt-2">● Active</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-foreground-muted">You don&apos;t have an active membership yet.</p>
            <p className="text-xs text-foreground-muted">Submit a request below or contact us directly on WhatsApp to get started.</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/#pricing" className="inline-block text-center rounded-full bg-accent-lime text-background font-semibold px-6 py-3 hover:bg-accent-lime-soft transition">
                View Plans
              </Link>
              <a href="https://wa.me/918950081878" target="_blank" className="inline-block text-center rounded-full border border-border-subtle text-foreground font-semibold px-6 py-3 hover:border-accent-lime transition">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}