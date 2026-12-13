"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateGalleryImage, createGalleryImage, deleteGalleryImage } from "@/actions/admin/gallery";
import ImageUploader from "@/components/admin/image-uploader";
import { useToast } from "@/components/ui/toast";

type GalleryImage = {
  id: string;
  imageUrl: string | null;
  altText: string;
  visible: boolean;
};

export default function GalleryEditor({ initial }: { initial: GalleryImage[] }) {
  const router = useRouter();
  const toast = useToast();
  const [items, setItems] = useState(initial);
  const [busy, setBusy] = useState<string | null>(null);

  function patch(idx: number, p: Partial<GalleryImage>) {
    setItems((all) => all.map((it, i) => (i === idx ? { ...it, ...p } : it)));
  }

  async function save(idx: number) {
    const it = items[idx];
    if (!it.imageUrl) {
      toast.show("Please upload an image first.", "error");
      return;
    }
    setBusy(it.id);
    const res = await updateGalleryImage({
      id: it.id,
      imageUrl: it.imageUrl,
      altText: it.altText,
      visible: it.visible,
    });
    setBusy(null);
    if (res.ok) {
      toast.show("Image saved.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function remove(id: string) {
    if (!confirm("Delete this image?")) return;
    setBusy(id);
    const res = await deleteGalleryImage(id);
    setBusy(null);
    if (res.ok) {
      setItems((all) => all.filter((i) => i.id !== id)); // Instant remove from UI
      toast.show("Image deleted.", "success");
      router.refresh();
    } else toast.show(res.error, "error");
  }

  async function addNew() {
    // Optimistically add a temporary slot so it appears instantly
    const tempId = "temp-" + Date.now();
    const newItem: GalleryImage = {
      id: tempId,
      imageUrl: null,
      altText: "New Gallery Image",
      visible: true,
    };
    setItems((all) => [...all, newItem]);

    const res = await createGalleryImage({
      imageUrl: "",
      altText: "New Gallery Image",
      visible: true,
    });

    if (res.ok) {
      toast.show("New slot added. Upload a photo now.", "success");
      router.refresh();
    } else {
      // Remove temp slot if failed
      setItems((all) => all.filter((i) => i.id !== tempId));
      toast.show(res.error, "error");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
        <div>
          <h1 className="font-display text-2xl md:text-4xl">Gallery</h1>
          <p className="text-xs md:text-sm text-foreground-muted mt-1">Upload photos to show on the homepage.</p>
        </div>
        <button onClick={addNew} className="rounded-full bg-accent-lime text-background font-semibold px-4 md:px-5 py-2 md:py-2.5 text-sm hover:bg-accent-lime-soft transition">
          + Add Image Slot
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((it, i) => (
          <div key={it.id} className="rounded-2xl border border-border-subtle bg-background-elevated p-4 md:p-6 space-y-4">
            
            <ImageUploader 
              value={it.imageUrl} 
              onChange={(url) => patch(i, { imageUrl: url })} 
              aspect="aspect-[4/3]" 
              label="Gallery Photo" 
            />

            <label className="block">
              <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">Alt Text (Accessibility)</span>
              <input 
                value={it.altText} 
                onChange={(e) => patch(i, { altText: e.target.value })} 
                className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm" 
                placeholder="e.g. Member lifting weights" 
              />
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={it.visible} onChange={(e) => patch(i, { visible: e.target.checked })} />
              Visible on homepage
            </label>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-border-subtle/50">
              <button onClick={() => save(i)} disabled={busy === it.id || it.id.startsWith("temp-")} className="rounded-full bg-accent-lime text-background font-semibold px-4 md:px-5 py-2 text-sm hover:bg-accent-lime-soft transition disabled:opacity-50">
                {busy === it.id ? "Saving…" : "Save Image"}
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