"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminMobileNav({ nav }: { nav: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex flex-col gap-1.5 p-2"
      >
        <span className={`w-6 h-0.5 bg-foreground transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`w-6 h-0.5 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
        <span className={`w-6 h-0.5 bg-foreground transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>

      {open && (
        <div className="absolute top-16 left-0 w-full bg-background-elevated border-b border-border-subtle shadow-2xl">
          <nav className="flex flex-col p-4 gap-1">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition ${
                  pathname === n.href ? "bg-accent-lime text-background" : "hover:bg-border-subtle/50"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <Link 
              href="/" 
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-medium text-foreground-muted hover:bg-border-subtle/50 mt-2 border-t border-border-subtle pt-4"
            >
              ← Back to site
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}