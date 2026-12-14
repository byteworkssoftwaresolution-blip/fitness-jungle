"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/plans", label: "Plans" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/cafe", label: "Cafe" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    // Wait for session to load, then check
    if (!isPending && isClient) {
      if (!session?.user) {
        router.push("/login?next=/admin");
      } else if (session.user.email !== process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
        router.push("/");
      }
    }
  }, [session, isPending, router, isClient]);

  // Show loading until the browser and session are ready
  if (!isClient || isPending || !session?.user) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-foreground">Checking admin access...</div>;
  }

  return (
    <div>
      <div className="border-b border-border-subtle bg-background-elevated">
        <div className="max-w-6xl mx-auto px-4 md:px-10 pt-4 pb-0">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs uppercase tracking-[0.25em] text-accent-lime">Admin</p>
            <Link href="/" className="text-xs rounded-full border border-border-subtle px-3 py-1.5 hover:border-accent-lime hover:text-accent-lime transition">
              ← Back to site
            </Link>
          </div>
          <nav className="flex gap-1 overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`px-3 py-2.5 text-xs md:text-sm whitespace-nowrap hover:text-accent-lime transition border-b-2 ${pathname === n.href ? 'border-accent-lime text-accent-lime' : 'border-transparent'}`}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <main className="max-w-6xl mx-auto px-4 md:px-10 py-6 md:py-10">{children}</main>
    </div>
  );
}