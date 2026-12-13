import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/seo";
import { getSiteSettings } from "@/lib/content";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}. Visit us in Panipat or call us directly.`,
};

export const revalidate = 60;

export default async function ContactPage() {
  const s = await getSiteSettings();

  return (
    <main className="min-h-[80vh] bg-background text-foreground py-16 md:py-32">
      <div className="max-w-4xl mx-auto px-4 md:px-14">
        
        <Reveal>
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent-lime transition mb-8">
            <span>←</span> Back to Home
          </Link>
        </Reveal>

        <Reveal>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-5 font-medium">Get in touch</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.02]">
            Let&apos;s talk <span className="italic text-accent-lime">fitness.</span>
          </h1>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 mt-16">
          <Reveal variant="left" delay={200}>
            <div className="space-y-8">
              <div>
                <h2 className="text-sm uppercase tracking-wider text-accent-lime mb-2">Address</h2>
                <p className="text-foreground-muted leading-relaxed">
                  {s?.address ?? "1st Floor, Shopping Center, 37-38, Sector-12, Huda, Panipat, Haryana 132103"}
                </p>
                {s?.mapsUrl && (
                  <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm text-accent-lime hover:text-accent-lime-soft transition">
                    Open in Google Maps →
                  </a>
                )}
              </div>
              <div>
                <h2 className="text-sm uppercase tracking-wider text-accent-lime mb-2">Email</h2>
                <a href={`mailto:${s?.email ?? "hello@fitnessjungle.com"}`} className="text-foreground-muted hover:text-accent-lime transition underline decoration-border-subtle underline-offset-4">
                  {s?.email ?? "hello@fitnessjungle.com"}
                </a>
              </div>
              <div>
                <h2 className="text-sm uppercase tracking-wider text-accent-lime mb-2">Contact / Socials</h2>
                <div className="text-foreground-muted space-y-2 whitespace-pre-wrap">
                  {s?.contactInfo ? s.contactInfo : (
                    <>
                      <p>{s?.phone || "+91 8950081878"}</p>
                      <p className="mt-2">
                        <a href="https://wa.me/918950081878" target="_blank" className="text-accent-lime hover:text-accent-lime-soft transition">
                          Message on WhatsApp →
                        </a>
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal variant="right" delay={300}>
            <div className="rounded-3xl border border-border-subtle bg-background-elevated p-8">
              <h2 className="font-display text-2xl mb-4">Send a message</h2>
              <p className="text-sm text-foreground-muted mb-6">We&apos;ll get back to you within 24 hours.</p>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />
                <input type="email" placeholder="Your Email" className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />
                <textarea rows={4} placeholder="Your Message" className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime"></textarea>
                <button type="button" className="w-full rounded-full bg-accent-lime text-background font-semibold py-3.5 hover:bg-accent-lime-soft transition">
                  Send Message
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}