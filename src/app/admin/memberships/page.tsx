import { db } from "@/lib/db";
import { memberships, user } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import ApprovalButton from "./approval-button";

export const dynamic = "force-dynamic";

export default async function AdminMembershipsPage() {
  const requests = await db
    .select({
      id: memberships.id,
      plan: memberships.plan,
      active: memberships.active,
      createdAt: memberships.createdAt,
      userName: user.name,
      userEmail: user.email,
    })
    .from(memberships)
    .innerJoin(user, eq(memberships.userId, user.id))
    .orderBy(desc(memberships.createdAt));

  const pending = requests.filter((r) => !r.active);
  const active = requests.filter((r) => r.active);

  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl mb-2">Membership Requests</h1>
      <p className="text-sm text-foreground-muted mb-10">Approve or review pending membership applications.</p>

      <div className="mb-12">
        <h2 className="text-lg font-semibold mb-4 text-accent-lime">Pending Applications</h2>
        {pending.length === 0 ? (
          <p className="text-foreground-muted text-sm">No pending requests.</p>
        ) : (
          <div className="space-y-3">
            {pending.map((req) => (
              <div key={req.id} className="rounded-2xl border border-border-subtle bg-background-elevated p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <p className="font-semibold text-lg">{req.userName}</p>
                  <p className="text-sm text-foreground-muted">{req.userEmail}</p>
                  <p className="text-sm font-medium text-accent-lime mt-1">Plan: {req.plan}</p>
                  <p className="text-xs text-foreground-muted mt-1">{new Date(req.createdAt).toLocaleDateString()}</p>
                </div>
                <ApprovalButton id={req.id} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4 text-foreground-muted">Active Members</h2>
        {active.length === 0 ? (
          <p className="text-foreground-muted text-sm">No active members yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {active.map((req) => (
              <div key={req.id} className="rounded-xl border border-border-subtle bg-background p-4 text-sm">
                <p className="font-medium">{req.userName}</p>
                <p className="text-foreground-muted text-xs">{req.userEmail}</p>
                <span className="inline-block mt-2 px-2 py-0.5 text-[10px] uppercase tracking-wider rounded-full bg-green-500/20 text-green-400">
                  {req.plan}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}