import { db } from "@/lib/db";
import { orders, orderItems, cafeItems } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import OrderActions from "./order-actions";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  let ordersWithItems: any[] = [];
  let errorMsg = null;

  try {
    const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));

    ordersWithItems = await Promise.all(
      allOrders.map(async (o) => {
        const items = await db
          .select({ 
            quantity: orderItems.quantity, 
            name: cafeItems.name, 
            price: orderItems.unitPriceCents 
          })
          .from(orderItems)
          .innerJoin(cafeItems, eq(orderItems.itemId, cafeItems.id))
          .where(eq(orderItems.orderId, o.id));
        return { ...o, items };
      })
    );
  } catch (err: any) {
    console.error("Failed to fetch orders:", err);
    errorMsg = err.message;
  }

  return (
    <div>
      <h1 className="font-display text-4xl mb-2">Café Orders</h1>
      <p className="text-foreground-muted mb-10">View and manage incoming orders.</p>

      {errorMsg ? (
        <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl">
          <p className="text-red-400 font-semibold mb-2">Failed to load orders</p>
          <p className="text-sm text-red-400/80">{errorMsg}</p>
        </div>
      ) : ordersWithItems.length === 0 ? (
        <p className="text-foreground-muted">No orders yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {ordersWithItems.map((order) => (
            <div key={order.id} className="rounded-2xl border border-border-subtle bg-background-elevated p-6 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="font-semibold text-lg">{order.guestName || "Member"}</p>
                  <p className="text-sm text-foreground-muted">{order.guestEmail} · {order.guestPhone}</p>
                  <p className="text-xs text-accent-lime mt-1 uppercase tracking-wider">
                    {order.orderType === "dine-in" ? `Dine-in · Table ${order.tableNumber || "-"}` : "Pickup"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-accent-lime font-mono">₹{((order.totalCents || 0) / 100).toFixed(0)}</p>
                  <span className={`inline-block mt-1 px-2 py-0.5 text-[10px] uppercase tracking-wider rounded-full ${
                    order.status === "pending" ? "bg-yellow-500/20 text-yellow-400" : 
                    order.status === "completed" ? "bg-green-500/20 text-green-400" : 
                    "bg-red-500/20 text-red-400"
                  }`}>
                    {order.status || "pending"}
                  </span>
                </div>
              </div>
              
              <ul className="space-y-1 text-sm border-t border-border-subtle/50 pt-4 flex-1">
                {order.items.map((item: any, i: number) => (
                  <li key={i} className="flex justify-between text-foreground-muted">
                    <span>{item.quantity}× {item.name}</span>
                    <span>₹{(((item.price || 0) * item.quantity) / 100).toFixed(0)}</span>
                  </li>
                ))}
              </ul>

              <OrderActions orderId={order.id} currentStatus={order.status || "pending"} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}