import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="font-display text-4xl mb-2">Admin</h1>
      <p className="text-foreground-muted mb-10">Edit your site content. Changes go live immediately.</p>

      <div className="grid md:grid-cols-2 gap-5">
        {[
          { href: "/admin/plans", title: "Membership Plans", desc: "Prices, features, visibility" },
          { href: "/admin/services", title: "Services", desc: "CrossFit, Yoga, Zumba, and more" },
          { href: "/admin/cafe", title: "Café Menu", desc: "Items, prices, availability" },
          { href: "/admin/settings", title: "Site Settings", desc: "Phone, email, address, hours, social" },
        ].map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-2xl border border-border-subtle bg-background-elevated p-6 hover:border-accent-lime/50 transition-colors"
          >
            <h2 className="text-lg font-semibold mb-1">{c.title}</h2>
            <p className="text-sm text-foreground-muted">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}