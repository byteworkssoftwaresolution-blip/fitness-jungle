"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { useToast } from "@/components/ui/toast";
import Link from "next/link";

export default function ApplyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const { data: session, isPending } = authClient.useSession();
  
  const planParam = searchParams.get("plan") || "Custom Plan";
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Fixed Number and removed "My phone is..."
  const whatsappNumber = "918950081878";
  const whatsappMsg = encodeURIComponent(`Hi Fitness Jungle, I'm ${session?.user?.name || 'interested'}. I want to apply for the ${planParam} membership.`);
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!session?.user) {
      router.push(`/login?next=/apply?plan=${encodeURIComponent(planParam)}`);
      return;
    }
    setLoading(true);

    const res = await fetch("/api/membership-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planName: planParam, phone, notes }),
    });

    if (res.ok) {
      setSubmitted(true);
      toast.show("Request sent! The gym will contact you soon.", "success");
    } else {
      toast.show("Failed to send request.", "error");
    }
    setLoading(false);
  }

  if (isPending) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (submitted) {
    return (
      <main className="min-h-[80vh] flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-accent-lime/20 text-accent-lime rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">✓</div>
          <h1 className="text-3xl font-display mb-4">Request Received!</h1>
          <p className="text-foreground-muted mb-8">We&apos;ve sent your application for the <strong>{planParam}</strong> plan to the gym. They will contact you shortly.</p>
          <a href={whatsappLink} target="_blank" className="inline-block px-6 py-3 bg-[#25D366] text-white rounded-full font-semibold mb-4 hover:bg-[#1ebd5a] transition">
            Message us on WhatsApp
          </a>
          <Link href="/" className="block text-sm text-foreground-muted hover:text-accent-lime mt-4">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 md:px-14 py-16 md:py-32 max-w-3xl mx-auto">
      
      <Link href="/#pricing" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent-lime transition mb-8">
        <span>←</span> Back to Pricing
      </Link>

      <div className="mb-12">
        <p className="text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 font-medium">Membership Application</p>
        <h1 className="font-display text-4xl md:text-6xl mb-2">Apply for {planParam}</h1>
        <p className="text-foreground-muted">Fill out the form below or contact us directly on WhatsApp.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="rounded-3xl border border-border-subtle bg-background-elevated p-6 md:p-8 space-y-4">
          <h2 className="font-display text-2xl mb-2">Request a Callback</h2>
          
          <div>
            <label className="block text-xs uppercase tracking-wider text-foreground-muted mb-2">Your Name</label>
            <input disabled value={session?.user?.name || ""} className="w-full rounded-xl bg-background/50 border border-border-subtle px-4 py-3 text-sm opacity-70" />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-foreground-muted mb-2">Email</label>
            <input disabled value={session?.user?.email || ""} className="w-full rounded-xl bg-background/50 border border-border-subtle px-4 py-3 text-sm opacity-70" />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-foreground-muted mb-2">Phone Number *</label>
            <input required type="tel" placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-foreground-muted mb-2">Notes (Optional)</label>
            <textarea rows={3} placeholder="Any specific goals or questions?" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />
          </div>

          <button disabled={loading} className="w-full rounded-full bg-accent-lime text-background font-semibold py-3.5 hover:bg-accent-lime-soft transition disabled:opacity-50 mt-4">
            {loading ? "Sending..." : "Submit Request"}
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-3xl border border-border-subtle bg-background-elevated p-6 md:p-8">
            <h2 className="font-display text-2xl mb-2">Want it instantly?</h2>
            <p className="text-sm text-foreground-muted mb-6">Skip the form and message us directly on WhatsApp. We usually reply within 15 minutes.</p>
            <a href={whatsappLink} target="_blank" className="flex items-center justify-center gap-2 w-full rounded-full bg-[#25D366] text-white font-semibold py-3.5 hover:bg-[#1ebd5a] transition">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
              Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-3xl border border-border-subtle bg-background-elevated p-6 md:p-8">
            <h2 className="font-display text-2xl mb-2">Visit us</h2>
            <p className="text-sm text-foreground-muted mb-4">Walk in and talk to our team directly.</p>
            <p className="text-sm leading-relaxed">1st Floor, Shopping Center, 37-38, Sector-12, Huda, Panipat</p>
          </div>
        </div>
      </div>
    </main>
  );
}