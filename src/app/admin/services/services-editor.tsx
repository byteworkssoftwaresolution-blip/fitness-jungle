"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { updateService, createService, deleteService } from "@/actions/admin/services";
import ImageUploader from "@/components/admin/image-uploader";
import { useToast } from "@/components/ui/toast";

type Service = {
  id: string;
  name: string;
  description: string;
  icon: string;
  visible: boolean;
  imageUrl: string | null;
};

const ICONS = ["dumbbell", "bike", "flame", "apple", "user", "activity", "yoga", "music"] as const;

export default function ServicesEditor({ initial }: { initial: Service[] }) {
  const router = useRouter();
  const toast = useToast();
  const [items, setItems] = useState(initial);
  const [busy, setBusy] = useState<string | null>(null);

  // Sync state when server sends new data
  useEffect(() => {
    setItems(initial);
  }, [initial]);

  function patch(idx: number, patch: Partial<Service>) {
    setItems((all) => all.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  }

  async function save(idx: number) {
    const s = items[idx];
    setBusy(s.id);
    const res = await updateService({
      id: s.id,
      name: s.name,
      description: s.description,
      icon: s.icon as typeof ICONS[number],
      visible: s.visible,
      imageUrl: s.imageUrl,
    });
    setBusy(null);
    if (res.ok) {
      toast.show("Service saved.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function remove(id: string) {
    if (!confirm("Delete this service?")) return;
    setBusy(id);
    const res = await deleteService(id);
    setBusy(null);
    if (res.ok) {
      toast.show("Service deleted.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function addNew() {
    const res = await createService({
      name: "New service",
      description: "",
      icon: "dumbbell",
      visible: true,
      imageUrl: null,
    });
    if (res.ok) {
      toast.show("Service created.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl md:text-4xl">Services</h1>
          <p className="text-sm text-foreground-muted mt-1">Services shown on the site.</p>
        </div>
        <button onClick={addNew} className="rounded-full bg-accent-lime text-background font-semibold px-5 py-2.5 hover:bg-accent-lime-soft transition">
          + New service
        </button>
      </div>

      <div className="space-y-6">
        {items.map((s, i) => (
          <div key={s.id} className="rounded-2xl border border-border-subtle bg-background-elevated p-5 md:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="block">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Name</span>
                <input value={s.name} onChange={(e) => patch(i, { name: e.target.value })} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Icon</span>
                <select value={s.icon} onChange={(e) => patch(i, { icon: e.target.value })} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm">
                  {ICONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm self-end pb-2">
                <input type="checkbox" checked={s.visible} onChange={(e) => patch(i, { visible: e.target.checked })} />
                Visible on site
              </label>
            </div>

            <label className="block">
              <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Description</span>
              <textarea value={s.description} onChange={(e) => patch(i, { description: e.target.value })} rows={2} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" />
            </label>

            <ImageUploader value={s.imageUrl} onChange={(url) => patch(i, { imageUrl: url })} aspect="aspect-[16/10]" label="Service photo" />

            <div className="flex flex-wrap gap-3">
              <button onClick={() => save(i)} disabled={busy === s.id} className="rounded-full bg-accent-lime text-background font-semibold px-5 py-2 hover:bg-accent-lime-soft transition disabled:opacity-50 text-sm">
                {busy === s.id ? "Saving…" : "Save"}
              </button>
              <button onClick={() => remove(s.id)} disabled={busy === s.id} className="rounded-full border border-red-500/40 text-red-400 font-semibold px-5 py-2 hover:bg-red-500/10 transition disabled:opacity-50 text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}