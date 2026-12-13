import { isAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";
import Link from "next/link";
import AdminMobileNav from "./mobile-nav";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/plans", label: "Plans" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/cafe", label: "Café" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/gallery", label: "Gallery" }, // ADDED
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/memberships", label: "Memberships" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await isAdmin();
  if (!admin) redirect("/login?next=/admin");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border-subtle bg-background/90 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="font-display text-lg md:text-xl font-semibold text-accent-lime">
              Admin
            </Link>
            <Link href="/" className="text-xs text-foreground-muted hover:text-foreground transition hidden md:inline-block">
              ← Back to site
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <Link 
                key={n.href} 
                href={n.href} 
                className="px-3 py-2 text-sm font-medium rounded-lg hover:bg-border-subtle/50 hover:text-accent-lime transition"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <AdminMobileNav nav={NAV} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-10 py-8 md:py-12">
        {children}
      </main>
    </div>
  );
}