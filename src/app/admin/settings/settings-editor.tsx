"use client";

import { useState } from "react";
import { updateSettings } from "@/actions/admin/settings";
import { useToast } from "@/components/ui/toast";

type Settings = {
  phone: string;
  email: string;
  address: string;
  mapsUrl: string;
  instagram: string;
  facebook: string;
  whatsapp: string;
  heroTitle: string;
  heroSubtitle: string;
  contactInfo: string;
};

const FIELDS: { key: keyof Settings; label: string; textarea?: boolean }[] = [
  { key: "heroTitle", label: "Hero Title" },
  { key: "heroSubtitle", label: "Hero Subtitle", textarea: true },
  { key: "contactInfo", label: "Footer Contact Info (Emails, Numbers, etc.)", textarea: true },
  { key: "phone", label: "Main Phone" },
  { key: "email", label: "Main Email" },
  { key: "address", label: "Address", textarea: true },
  { key: "mapsUrl", label: "Google Maps URL" },
  { key: "instagram", label: "Instagram URL" },
  { key: "facebook", label: "Facebook URL" },
  { key: "whatsapp", label: "WhatsApp Number (for link)" },
];

export default function SettingsEditor({ initial }: { initial: Settings }) {
  const toast = useToast();
  const [s, setS] = useState(initial);

  async function save() {
    const res = await updateSettings(s);
    if (res.ok) toast.show("Settings saved.", "success");
    else toast.show(res.error, "error");
  }

  return (
    <div className="rounded-2xl border border-border-subtle bg-background-elevated p-6 space-y-4">
      {FIELDS.map((f) => (
        <label key={f.key} className="block">
          <span className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider">{f.label}</span>
          {f.textarea ? (
            <textarea
              value={s[f.key]}
              onChange={(e) => setS({ ...s, [f.key]: e.target.value })}
              rows={3}
              className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm focus:outline-none focus:border-accent-lime"
            />
          ) : (
            <input
              value={s[f.key]}
              onChange={(e) => setS({ ...s, [f.key]: e.target.value })}
              className="mt-1 w-full rounded-lg bg-background border border-border-subtle px-3 py-2 text-sm focus:outline-none focus:border-accent-lime"
            />
          )}
        </label>
      ))}
      <button onClick={save} className="rounded-full bg-accent-lime text-background font-semibold px-6 py-2.5 mt-4 hover:bg-accent-lime-soft transition">
        Save All Settings
      </button>
    </div>
  );
}