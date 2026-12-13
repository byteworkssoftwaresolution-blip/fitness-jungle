"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useToast } from "@/components/ui/toast";

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await authClient.signIn.email({ email, password });
      if (res.error) {
        setErr(res.error.message ?? "Invalid credentials.");
        setLoading(false);
        return;
      }
      toast.show("Welcome back!", "success");
      router.push("/membership");
      router.refresh();
    } catch {
      setErr("Network error. Try again.");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12 relative">
      <div className="absolute top-8 left-4 md:left-14">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent-lime transition">
          <span>←</span> Back to Home
        </Link>
      </div>

      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-3xl border border-border-subtle bg-background-elevated p-6 md:p-8 space-y-4">
        <h1 className="font-display text-3xl">Welcome back</h1>

        <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />

        <div className="relative">
          <input
            required
            type={showPw ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 pr-16 text-sm focus:outline-none focus:border-accent-lime"
          />
          <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-foreground-muted hover:text-accent-lime">
            {showPw ? "Hide" : "Show"}
          </button>
        </div>

        {err && <p className="text-sm text-red-400">{err}</p>}

        <button disabled={loading} className="w-full rounded-full bg-accent-lime text-background font-semibold py-3.5 hover:bg-accent-lime-soft transition disabled:opacity-50">
          {loading ? "Signing in…" : "Sign in"}
        </button>

        <p className="text-xs text-center text-foreground-muted">
          New here? <Link href="/signup" className="text-accent-lime">Create account</Link>
        </p>
      </form>
    </main>
  );
}