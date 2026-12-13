import { db } from "@/lib/db";
import { orders } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function MyOrdersPage() {
  const recentOrders = await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(10);

  return (
    <main className="min-h-screen px-4 md:px-14 py-16 md:py-32 max-w-2xl mx-auto">
      <Link href="/cafe" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent-lime transition mb-8">
        <span>←</span> Back to Café
      </Link>

      <h1 className="font-display text-4xl mb-8">Recent Orders</h1>

      {recentOrders.length === 0 ? (
        <p className="text-foreground-muted">No orders found.</p>
      ) : (
        <div className="space-y-4">
          {recentOrders.map((o) => (
            <Link key={o.id} href={`/cafe/orders/${o.id}`} className="block rounded-2xl border border-border-subtle bg-background-elevated p-6 hover:border-accent-lime/50 transition">
              <div className="flex justify-between items-center mb-2">
                <p className="font-semibold">{o.guestName || "Member"}</p>
                <p className="text-accent-lime font-mono">₹{((o.totalCents || 0) / 100).toFixed(0)}</p>
              </div>
              <div className="flex justify-between text-sm text-foreground-muted">
                <span>{new Date(o.createdAt).toLocaleDateString()}</span>
                <span className="uppercase tracking-wider text-[10px]">{o.status}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}