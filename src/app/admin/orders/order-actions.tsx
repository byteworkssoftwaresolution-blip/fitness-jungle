"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/toast";

export default function OrderActions({ orderId, currentStatus }: { orderId: string; currentStatus: string }) {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(currentStatus);

  async function handleUpdate(newStatus: string) {
    setStatus(newStatus);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/orders", {
        method: "POST",
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      if (res.ok) {
        toast.show(`Order updated to ${newStatus}.`, "success");
        router.refresh();
      } else {
        toast.show("Failed to update order.", "error");
      }
    } catch {
      toast.show("Network error.", "error");
    }
    setLoading(false);
  }

  return (
    <div className="mt-4 flex gap-2">
      <select
        value={status}
        onChange={(e) => handleUpdate(e.target.value)}
        disabled={loading}
        className="flex-1 rounded-full bg-background border border-border-subtle px-4 py-2 text-sm font-semibold focus:outline-none focus:border-accent-lime"
      >
        <option value="pending">Pending</option>
        <option value="preparing">Preparing</option>
        <option value="ready">Ready</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>
  );
}