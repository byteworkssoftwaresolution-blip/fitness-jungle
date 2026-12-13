import { db } from "@/lib/db";
import { orders, memberships, cafeItems, orderItems } from "@/db/schema"; // Added orderItems
import { eq, sql, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  // 1. Revenue & Orders
  const [orderStats] = await db
    .select({
      totalRevenue: sql<number>`sum(${orders.totalCents})`,
      orderCount: sql<number>`count(${orders.id})`,
    })
    .from(orders)
    .where(eq(orders.status, "completed"));

  // 2. Active Members
  const [memberStats] = await db
    .select({
      activeMembers: sql<number>`count(${memberships.id})`,
    })
    .from(memberships)
    .where(eq(memberships.active, true));

  // 3. Top Selling Items
  const topItems = await db
    .select({
      name: cafeItems.name,
      totalSold: sql<number>`sum(${orderItems.quantity})`,
    })
    .from(orderItems)
    .innerJoin(cafeItems, eq(orderItems.itemId, cafeItems.id))
    .groupBy(cafeItems.name)
    .orderBy(desc(sql`sum(${orderItems.quantity})`))
    .limit(5);

  return (
    <div>
      <h1 className="font-display text-4xl mb-2">Analytics</h1>
      <p className="text-foreground-muted mb-10">Business intelligence and performance metrics.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="rounded-3xl border border-border-subtle bg-background-elevated p-8">
          <p className="text-sm uppercase tracking-wider text-foreground-muted mb-2">Total Revenue</p>
          <p className="text-4xl font-display text-accent-lime">
            ₹{((orderStats.totalRevenue || 0) / 100).toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-3xl border border-border-subtle bg-background-elevated p-8">
          <p className="text-sm uppercase tracking-wider text-foreground-muted mb-2">Café Orders</p>
          <p className="text-4xl font-display text-foreground">
            {orderStats.orderCount || 0}
          </p>
        </div>
        <div className="rounded-3xl border border-border-subtle bg-background-elevated p-8">
          <p className="text-sm uppercase tracking-wider text-foreground-muted mb-2">Active Members</p>
          <p className="text-4xl font-display text-foreground">
            {memberStats.activeMembers || 0}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-border-subtle bg-background-elevated p-8">
        <h2 className="font-display text-2xl mb-6">Top Selling Café Items</h2>
        {topItems.length === 0 ? (
          <p className="text-foreground-muted">No sales data yet.</p>
        ) : (
          <div className="space-y-4">
            {topItems.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between py-2 border-b border-border-subtle/50 last:border-0">
                <div className="flex items-center gap-4">
                  <span className="text-foreground-muted font-mono">0{i + 1}</span>
                  <span className="font-medium">{item.name}</span>
                </div>
                <span className="text-accent-lime font-mono">{item.totalSold} sold</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}