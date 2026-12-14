"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import MobileMenu from "./mobile-menu";
import { useToast } from "@/components/ui/toast";

export default function SiteHeader() {
  const router = useRouter();
  const toast = useToast();
  const { data: session, isPending } = authClient.useSession();

  const isLoggedIn = !!session?.user;
  const isAdmin = session?.user?.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL;
  const initial = session?.user?.name ? session.user.name.charAt(0).toUpperCase() : "U";

  async function handleLogout() {
    await authClient.signOut();
    toast.show("Logged out successfully.", "success");
    router.push("/");
    router.refresh();
  }

  if (isPending) return <div className="h-16 md:h-20 bg-background border-b border-border-subtle" />;

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-background/90 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-14 h-16 md:h-20">
        <Link href="/" className="font-display text-xl md:text-2xl font-semibold text-accent-lime">
          Fitness Jungle
        </Link>

        {/* Desktop Menu - Hidden on Mobile */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/#gym" className="hover:text-accent-lime transition">Gym</Link>
          <Link href="/cafe" className="hover:text-accent-lime transition">Café</Link>
          <Link href="/#services" className="hover:text-accent-lime transition">Services</Link>
          <Link href="/#pricing" className="hover:text-accent-lime transition">Pricing</Link>
          <Link href="/contact" className="hover:text-accent-lime transition">Contact</Link>
          
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              {isAdmin && (
                <Link href="/admin" className="text-accent-lime hover:text-accent-lime-soft transition font-bold">
                  Admin
                </Link>
              )}
              <Link href="/membership" className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-lime text-background font-bold text-sm hover:bg-accent-lime-soft transition-all" title={session.user.name}>
                {initial}
              </Link>
              <button onClick={handleLogout} className="text-foreground-muted hover:text-red-400 transition-colors">
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="rounded-full border border-accent-lime/40 px-5 py-2 hover:border-accent-lime hover:bg-accent-lime hover:text-background transition-all">
              Log in
            </Link>
          )}
          
          {!isLoggedIn && (
            <Link href="/signup" className="rounded-full bg-accent-lime text-background px-5 py-2 font-semibold hover:bg-accent-lime-soft transition-all">
              Join
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button - Shown only on Mobile */}
        <MobileMenu 
          isLoggedIn={isLoggedIn} 
          isAdmin={isAdmin} 
          userName={session?.user?.name ?? null} 
        />
      </div>
    </header>
  );
}