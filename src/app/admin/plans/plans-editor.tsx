"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { updatePlan, createPlan, deletePlan } from "@/actions/admin/plans";
import { useToast } from "@/components/ui/toast";

type Plan = {
  id: string;
  name: string;
  priceCents: number;
  period: string;
  features: string[];
  accent: boolean;
  visible: boolean;
};

export default function PlansEditor({ initial }: { initial: Plan[] }) {
  const router = useRouter();
  const toast = useToast();
  const [items, setItems] = useState(initial);
  const [busy, setBusy] = useState<string | null>(null);

  // Sync state when server sends new data
  useEffect(() => {
    setItems(initial);
  }, [initial]);

  function patch(idx: number, patch: Partial<Plan>) {
    setItems((all) => all.map((p, i) => (i === idx ? { ...p, ...patch } : p)));
  }

  async function save(idx: number) {
    const p = items[idx];
    setBusy(p.id);
    const res = await updatePlan({
      id: p.id,
      name: p.name,
      priceCents: p.priceCents,
      period: p.period as "mo" | "yr",
      features: p.features,
      accent: p.accent,
      visible: p.visible,
    });
    setBusy(null);
    if (res.ok) {
      toast.show("Plan saved.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function remove(id: string) {
    if (!confirm("Delete this plan?")) return;
    setBusy(id);
    const res = await deletePlan(id);
    setBusy(null);
    if (res.ok) {
      toast.show("Plan deleted.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function addNew() {
    const res = await createPlan({
      name: "New plan",
      priceCents: 99900,
      period: "mo",
      features: ["Feature one", "Feature two"],
      accent: false,
      visible: true,
    });
    if (res.ok) {
      toast.show("Plan created.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl md:text-4xl">Membership Plans</h1>
          <p className="text-sm text-foreground-muted mt-1">Edit prices, features, and visibility.</p>
        </div>
        <button onClick={addNew} className="rounded-full bg-accent-lime text-background font-semibold px-5 py-2.5 hover:bg-accent-lime-soft transition">
          + New plan
        </button>
      </div>

      <div className="space-y-6">
        {items.map((p, i) => (
          <div key={p.id} className="rounded-2xl border border-border-subtle bg-background-elevated p-5 md:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="block">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Name</span>
                <input value={p.name} onChange={(e) => patch(i, { name: e.target.value })} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Price (₹)</span>
                <input type="number" value={p.priceCents / 100} onChange={(e) => patch(i, { priceCents: Math.round(parseFloat(e.target.value || "0") * 100) })} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Period</span>
                <select value={p.period} onChange={(e) => patch(i, { period: e.target.value })} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm">
                  <option value="mo">/ mo</option>
                  <option value="yr">/ yr</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Features (one per line)</span>
              <textarea value={p.features.join("\n")} onChange={(e) => patch(i, { features: e.target.value.split("\n").filter(Boolean) })} rows={4} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 font-mono text-sm" />
            </label>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={p.accent} onChange={(e) => patch(i, { accent: e.target.checked })} />
                Highlighted
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={p.visible} onChange={(e) => patch(i, { visible: e.target.checked })} />
                Visible on site
              </label>
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={() => save(i)} disabled={busy === p.id} className="rounded-full bg-accent-lime text-background font-semibold px-5 py-2 hover:bg-accent-lime-soft transition disabled:opacity-50 text-sm">
                {busy === p.id ? "Saving…" : "Save"}
              </button>
              <button onClick={() => remove(p.id)} disabled={busy === p.id} className="rounded-full border border-red-500/40 text-red-400 font-semibold px-5 py-2 hover:bg-red-500/10 transition disabled:opacity-50 text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}