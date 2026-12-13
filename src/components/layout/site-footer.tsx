import Link from "next/link";
import { getSiteSettings } from "@/lib/content";

export default async function SiteFooter() {
  const s = await getSiteSettings();

  return (
    <footer id="contact" className="border-t border-border-subtle bg-background-elevated mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-14 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <p className="font-display text-2xl text-accent-lime">Fitness Jungle</p>
          <p className="mt-4 text-sm text-foreground-muted leading-relaxed max-w-xs">
            {s?.address ?? "1st Floor, Shopping Center, 37-38, Sector-12, Huda, Panipat, Haryana 132103"}
          </p>
        </div>
        
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent-lime mb-4">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/#gym" className="hover:text-accent-lime transition">The Gym</Link></li>
            <li><Link href="/cafe" className="hover:text-accent-lime transition">The Café</Link></li>
            <li><Link href="/#services" className="hover:text-accent-lime transition">Services</Link></li>
            <li><Link href="/#pricing" className="hover:text-accent-lime transition">Pricing</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent-lime mb-4">Contact</p>
          <div className="space-y-2 text-sm text-foreground-muted">
            {s?.contactInfo ? (
              <p className="whitespace-pre-wrap">{s.contactInfo}</p>
            ) : (
              <>
                <p>{s?.email ?? "hello@fitnessjungle.com"}</p>
                <p>{s?.phone ?? "+91 98765 43210"}</p>
              </>
            )}
            
            {/* SOCIAL LINKS */}
            <div className="flex gap-4 pt-4">
              {s?.instagram && (
                <a href={s.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent-lime transition flex items-center gap-1">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  Instagram
                </a>
              )}
              {s?.facebook && (
                <a href={s.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent-lime transition flex items-center gap-1">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                  Facebook
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 md:px-14 py-6 text-xs text-foreground-muted flex flex-col md:flex-row justify-between gap-4">
          <p>© {new Date().getFullYear()} Fitness Jungle. All rights reserved.</p>
          <p>Train Wild. Live Strong.</p>
        </div>
      </div>
    </footer>
  );
}