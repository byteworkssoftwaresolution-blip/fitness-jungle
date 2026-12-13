"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function MobileMenu({
  isLoggedIn,
  isAdmin,
  userName,
}: {
  isLoggedIn: boolean;
  isAdmin: boolean;
  userName: string | null;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const initial = userName ? userName.charAt(0).toUpperCase() : "U";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  async function handleLogout() {
    await authClient.signOut();
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  const links = [
    { href: "/#gym", label: "Gym" },
    { href: "/cafe", label: "Café" },
    { href: "/#services", label: "Services" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
    ...(isAdmin ? [{ href: "/admin", label: "Admin Dashboard" }] : []),
  ];

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Menu"
        aria-expanded={open}
        className="md:hidden relative z-[60] w-10 h-10 flex items-center justify-center text-foreground hover:text-accent-lime transition-colors"
      >
        <span className={`absolute w-6 h-0.5 bg-current transition-all duration-300 ${open ? "rotate-45" : "-translate-y-2"}`} />
        <span className={`absolute w-6 h-0.5 bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
        <span className={`absolute w-6 h-0.5 bg-current transition-all duration-300 ${open ? "-rotate-45" : "translate-y-2"}`} />
      </button>

      {open && (
        <div className="fixed inset-0 top-[64px] bg-background z-50 md:hidden flex flex-col border-t border-border-subtle h-[calc(100vh-64px)]">
          <nav className="flex flex-col px-6 py-6 gap-1 flex-1 overflow-y-auto">
            {isLoggedIn && (
              <Link
                href="/membership"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 py-4 text-xl font-medium border-b border-border-subtle hover:text-accent-lime transition"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-lime text-background font-bold text-sm">
                  {initial}
                </div>
                My Account
              </Link>
            )}
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-4 text-xl font-medium border-b border-border-subtle hover:text-accent-lime transition"
              >
                {l.label}
              </Link>
            ))}
            
            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="text-left py-4 text-xl font-medium text-red-400 hover:text-red-300 transition"
              >
                Logout
              </button>
            )}
          </nav>

          {/* ADDED LOGIN / SIGNUP BUTTONS FOR MOBILE */}
          {!isLoggedIn && (
            <div className="p-6 mt-auto border-t border-border-subtle bg-background-elevated flex flex-col gap-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block text-center rounded-full border border-accent-lime/40 text-foreground font-semibold py-4 hover:bg-accent-lime/10 transition"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="block text-center rounded-full bg-accent-lime text-background font-semibold py-4"
              >
                Join Now
              </Link>
            </div>
          )}
        </div>
      )}
    </>
  );
}