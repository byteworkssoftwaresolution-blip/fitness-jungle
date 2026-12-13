import { db } from "@/lib/db";
import { orders, orderItems, cafeItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";

export default async function TrackOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  // Fetch the order
  const [order] = await db.select().from(orders).where(eq(orders.id, resolvedParams.id));
  
  if (!order) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-display mb-4">Order not found</h1>
        <p className="text-foreground-muted mb-8">We couldn&apos;t find an order with that ID.</p>
        <Link href="/cafe" className="px-6 py-3 bg-accent-lime text-background rounded-full font-semibold">
          Back to Café
        </Link>
      </main>
    );
  }

  // Fetch the items
  const items = await db
    .select({ quantity: orderItems.quantity, name: cafeItems.name, price: orderItems.unitPriceCents })
    .from(orderItems)
    .innerJoin(cafeItems, eq(orderItems.itemId, cafeItems.id))
    .where(eq(orderItems.orderId, order.id));

  return (
    <main className="min-h-screen px-4 md:px-14 py-16 md:py-32 max-w-lg mx-auto">
      <Link href="/cafe" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent-lime transition mb-8">
        <span>←</span> Back to Café
      </Link>

      <div className="rounded-3xl border border-border-subtle bg-background-elevated p-8">
        <h1 className="font-display text-3xl mb-2">Order Tracking</h1>
        <p className="text-sm text-foreground-muted mb-8">Order ID: {order.id.slice(0, 8)}</p>

        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between">
            <span className="text-foreground-muted">Status</span>
            <span className={`px-3 py-1 rounded-full text-xs uppercase tracking-wider font-semibold ${
              order.status === "pending" ? "bg-yellow-500/20 text-yellow-400" : 
              order.status === "preparing" ? "bg-blue-500/20 text-blue-400" :
              order.status === "ready" ? "bg-purple-500/20 text-purple-400" :
              order.status === "completed" ? "bg-green-500/20 text-green-400" : 
              "bg-red-500/20 text-red-400"
            }`}>
              {order.status}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-foreground-muted">Total</span>
            <span className="font-mono text-accent-lime">₹{((order.totalCents || 0) / 100).toFixed(0)}</span>
          </div>
        </div>

        <div className="border-t border-border-subtle pt-4">
          <h2 className="text-sm uppercase tracking-wider text-accent-lime mb-3">Items</h2>
          <ul className="space-y-2 text-sm text-foreground-muted">
            {items.map((item, i) => (
              <li key={i} className="flex justify-between">
                <span>{item.quantity}× {item.name}</span>
                <span>₹{((item.price * item.quantity) / 100).toFixed(0)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}