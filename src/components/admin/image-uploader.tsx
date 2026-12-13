"use client";

import { useState } from "react";
import Image from "next/image";
import { uploadImage } from "@/actions/admin/upload";
import { useToast } from "@/components/ui/toast";

export default function ImageUploader({
  value,
  onChange,
  aspect = "aspect-[4/3]",
  label = "Image",
}: {
  value: string | null;
  onChange: (url: string | null) => void;
  aspect?: string;
  label?: string;
}) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      toast.show("File is too large. Max 8MB.", "error");
      return;
    }

    setBusy(true);
    const fd = new FormData();
    fd.append("file", file);
    
    try {
      const res = await uploadImage(fd);
      if (res.ok) {
        onChange(res.url);
        toast.show("Image uploaded.", "success");
      } else {
        toast.show(res.error, "error");
      }
    } catch (err) {
      toast.show("Upload failed. Check server logs.", "error");
    }
    setBusy(false);
    e.target.value = "";
  }

  return (
    <div>
      <p className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider mb-2">{label}</p>
      <div className={`relative ${aspect} w-full rounded-xl overflow-hidden border border-border-subtle bg-background`}>
        {value ? (
          <Image src={value} alt="" fill sizes="400px" className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-foreground-muted">No image</div>
        )}
        {busy && <div className="absolute inset-0 bg-background/70 flex items-center justify-center text-sm">Uploading…</div>}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <label className="cursor-pointer rounded-full bg-accent-lime text-background font-semibold px-4 py-2 text-sm hover:bg-accent-lime-soft transition">
          {value ? "Replace" : "Upload"}
          <input type="file" accept="image/*" onChange={onFile} className="hidden" />
        </label>
        {value && (
          <button type="button" onClick={() => { onChange(null); toast.show("Image removed.", "success"); }} className="rounded-full border border-red-500/40 text-red-400 font-semibold px-4 py-2 text-sm hover:bg-red-500/10 transition">
            Remove
          </button>
        )}
      </div>
      <p className="mt-2 text-[10px] md:text-xs text-foreground-muted">Max size: 8MB. Formats: JPG, PNG, WebP.</p>
    </div>
  );
}