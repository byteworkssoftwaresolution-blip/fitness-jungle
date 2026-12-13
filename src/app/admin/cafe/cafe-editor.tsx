"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  updateCafeItem, 
  createCafeItem, 
  deleteCafeItem,
  createCategory,
  deleteCategory
} from "@/actions/admin/cafe";
import ImageUploader from "@/components/admin/image-uploader";
import { useToast } from "@/components/ui/toast";

type Category = { id: string; name: string };
type Variant = { name: string; priceCents: number };
type Item = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  categoryId: string | null;
  available: boolean;
  imageUrl: string | null;
  variants: Variant[];
};

export default function CafeEditor({ initial, categories }: { initial: Item[], categories: Category[] }) {
  const router = useRouter();
  const toast = useToast();
  const [items, setItems] = useState(initial);
  const [busy, setBusy] = useState<string | null>(null);
  const [newCatName, setNewCatName] = useState("");

  // This fixes the "only shows on refresh" issue
  useEffect(() => {
    setItems(initial);
  }, [initial]);

  function patch(idx: number, p: Partial<Item>) {
    setItems((all) => all.map((it, i) => (i === idx ? { ...it, ...p } : it)));
  }

  function addVariant(idx: number) {
    const it = items[idx];
    patch(idx, { variants: [...(it.variants || []), { name: "New size", priceCents: 0 }] });
  }

  function removeVariant(itemIdx: number, varIdx: number) {
    const it = items[itemIdx];
    patch(itemIdx, { variants: it.variants.filter((_, i) => i !== varIdx) });
  }

  function updateVariant(itemIdx: number, varIdx: number, p: Partial<Variant>) {
    const it = items[itemIdx];
    const newVariants = [...it.variants];
    newVariants[varIdx] = { ...newVariants[varIdx], ...p };
    patch(itemIdx, { variants: newVariants });
  }

  async function save(idx: number) {
    const it = items[idx];
    setBusy(it.id);
    const res = await updateCafeItem({
      id: it.id,
      name: it.name,
      description: it.description,
      priceCents: it.priceCents,
      categoryId: it.categoryId || null,
      available: it.available,
      imageUrl: it.imageUrl,
      variants: it.variants,
    });
    setBusy(null);
    if (res.ok) {
      toast.show("Item saved.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function remove(id: string) {
    if (!confirm("Delete this item?")) return;
    setBusy(id);
    const res = await deleteCafeItem(id);
    setBusy(null);
    if (res.ok) {
      toast.show("Item deleted.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function addNew() {
    const res = await createCafeItem({
      name: "New item",
      description: "",
      priceCents: 0,
      categoryId: categories[0]?.id || null,
      available: true,
      imageUrl: null,
      variants: [],
    });
    if (res.ok) {
      toast.show("Item created.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setBusy("new-cat");
    const res = await createCategory(newCatName);
    setBusy(null);
    if (res.ok) {
      setNewCatName("");
      toast.show("Category added.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function handleDeleteCategory(id: string) {
    if (!confirm("Delete this category? Items will become uncategorized.")) return;
    setBusy(id);
    const res = await deleteCategory(id);
    setBusy(null);
    if (res.ok) {
      toast.show("Category deleted.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
        <div>
          <h1 className="font-display text-2xl md:text-4xl">Café Menu</h1>
          <p className="text-xs md:text-sm text-foreground-muted mt-1">Manage categories, items, and variants.</p>
        </div>
        <button onClick={addNew} className="rounded-full bg-accent-lime text-background font-semibold px-4 md:px-5 py-2 md:py-2.5 text-sm hover:bg-accent-lime-soft transition">
          + New item
        </button>
      </div>

      <div className="mb-10 rounded-2xl border border-border-subtle bg-background-elevated p-4 md:p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-lime mb-4">Manage Categories</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map(c => (
            <div key={c.id} className="flex items-center gap-2 bg-background border border-border-subtle px-3 py-1.5 rounded-lg text-sm">
              <span>{c.name}</span>
              <button onClick={() => handleDeleteCategory(c.id)} disabled={busy === c.id} className="text-red-400 hover:text-red-300 ml-1 disabled:opacity-50">×</button>
            </div>
          ))}
          {categories.length === 0 && <span className="text-xs text-foreground-muted italic">No categories yet.</span>}
        </div>
        <form onSubmit={handleAddCategory} className="flex gap-2 max-w-sm">
          <input value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="New category name..." className="flex-1 rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" />
          <button disabled={busy === "new-cat" || !newCatName.trim()} className="rounded-lg bg-border-subtle px-4 py-2 text-sm hover:bg-white/10 transition disabled:opacity-50">Add</button>
        </form>
      </div>

      <div className="space-y-4 md:space-y-6">
        {items.map((it, i) => (
          <div key={it.id} className="rounded-2xl border border-border-subtle bg-background-elevated p-4 md:p-6 space-y-3 md:space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <label className="block col-span-2">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Name</span>
                <input value={it.name} onChange={(e) => patch(i, { name: e.target.value })} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Base Price (₹)</span>
                <input type="number" value={it.priceCents / 100 || ""} onChange={(e) => patch(i, { priceCents: Math.round(parseFloat(e.target.value || "0") * 100) })} placeholder="0" className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Category</span>
                <select value={it.categoryId || ""} onChange={(e) => patch(i, { categoryId: e.target.value || null })} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm">
                  <option value="">Uncategorized</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Description</span>
              <textarea value={it.description} onChange={(e) => patch(i, { description: e.target.value })} rows={2} className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" />
            </label>

            <div className="border border-border-subtle/50 rounded-xl p-3 bg-background/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Variants (Sizes/Portions)</span>
                <button onClick={() => addVariant(i)} className="text-xs text-accent-lime hover:text-accent-lime-soft">+ Add variant</button>
              </div>
              {it.variants?.length > 0 ? (
                <div className="space-y-2">
                  {it.variants.map((v, vi) => (
                    <div key={vi} className="flex gap-2 items-center">
                      <input value={v.name} onChange={(e) => updateVariant(i, vi, { name: e.target.value })} placeholder="e.g. Quarter" className="flex-1 rounded-lg bg-background border border-border-subtle px-3 py-1.5 text-sm" />
                      <input type="number" value={v.priceCents / 100 || ""} onChange={(e) => updateVariant(i, vi, { priceCents: Math.round(parseFloat(e.target.value || "0") * 100) })} placeholder="0" className="w-24 rounded-lg bg-background border border-border-subtle px-3 py-1.5 text-sm" />
                      <button onClick={() => removeVariant(i, vi)} className="text-red-400 hover:text-red-300 px-2">×</button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-foreground-muted italic">No variants. Base price will be used.</p>
              )}
            </div>

            <ImageUploader value={it.imageUrl} onChange={(url) => patch(i, { imageUrl: url })} aspect="aspect-[16/10]" label="Item photo" />

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={it.available} onChange={(e) => patch(i, { available: e.target.checked })} />
              Available on menu
            </label>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-border-subtle/50">
              <button onClick={() => save(i)} disabled={busy === it.id} className="rounded-full bg-accent-lime text-background font-semibold px-4 md:px-5 py-2 text-sm hover:bg-accent-lime-soft transition disabled:opacity-50">
                {busy === it.id ? "Saving…" : "Save Changes"}
              </button>
              <button onClick={() => remove(it.id)} disabled={busy === it.id} className="rounded-full border border-red-500/40 text-red-400 font-semibold px-4 md:px-5 py-2 text-sm hover:bg-red-500/10 transition disabled:opacity-50">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}