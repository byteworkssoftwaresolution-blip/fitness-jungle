"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useToast } from "@/components/ui/toast";

export default function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planName = searchParams.get("plan");
  
  // Check if the user is already logged in
  const { data: session, isPending } = authClient.useSession();
  
  const toast = useToast();
  const [step, setStep] = useState<"register" | "verify">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(300); 

  // If already logged in, skip signup and go straight to membership
  useEffect(() => {
    if (!isPending && session?.user) {
      if (planName) {
        router.push(`/membership?plan=${encodeURIComponent(planName)}`);
      } else {
        router.push("/membership");
      }
    }
  }, [session, isPending, planName, router]);

  useEffect(() => {
    if (step !== "verify" || timer <= 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [step, timer]);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await authClient.signUp.email({ name, email, password });
      if (res.error) {
        setErr(res.error.message ?? "Could not sign up.");
        setLoading(false);
        return;
      }
      toast.show("Verification code sent to your email.", "success");
      setStep("verify");
      setTimer(300);
    } catch {
      setErr("Network error. Try again.");
    }
    setLoading(false);
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await authClient.emailOtp.verifyEmail({
        email,
        otp,
      });
      
      if (res.error) {
        setErr(res.error.message ?? "Invalid or expired code.");
        setLoading(false);
        return;
      }
      
      toast.show("Email verified! Welcome.", "success");
      
      if (planName) {
        router.push(`/membership?plan=${encodeURIComponent(planName)}`);
      } else {
        router.push("/membership");
      }
      router.refresh();
    } catch {
      setErr("Network error. Try again.");
    }
    setLoading(false);
  }

  // Show a loading state while checking session
  if (isPending) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center">
        <p className="text-foreground-muted">Checking session...</p>
      </main>
    );
  }

  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12 relative">
      <div className="absolute top-8 left-4 md:left-14">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent-lime transition">
          <span>←</span> Back to Home
        </Link>
      </div>

      {step === "register" ? (
        <form onSubmit={handleRegister} className="w-full max-w-sm rounded-3xl border border-border-subtle bg-background-elevated p-6 md:p-8 space-y-4">
          <h1 className="font-display text-3xl">Join the Jungle</h1>
          <p className="text-sm text-foreground-muted">Create your account. We will send a code to verify.</p>

          <input required placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />
          <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />

          <div className="relative">
            <input
              required
              type={showPw ? "text" : "password"}
              minLength={10}
              placeholder="Password (min 10 chars)"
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
            {loading ? "Sending code…" : "Create account"}
          </button>
          <p className="text-xs text-center text-foreground-muted">
            Have an account? <Link href="/login" className="text-accent-lime">Log in</Link>
          </p>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="w-full max-w-sm rounded-3xl border border-border-subtle bg-background-elevated p-6 md:p-8 space-y-4">
          <h1 className="font-display text-3xl">Verify Email</h1>
          <p className="text-sm text-foreground-muted">Enter the 6-digit code sent to <strong>{email}</strong>.</p>
          
          <div className="text-center text-2xl font-mono text-accent-lime mb-2">
            {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, "0")}
          </div>

          <input
            required
            type="text"
            maxLength={6}
            placeholder="000000"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            className="w-full rounded-xl bg-background border border-border-subtle px-4 py-4 text-center text-2xl tracking-[0.5em] font-mono focus:outline-none focus:border-accent-lime"
          />

          {err && <p className="text-sm text-red-400">{err}</p>}
          <button disabled={loading || timer <= 0} className="w-full rounded-full bg-accent-lime text-background font-semibold py-3.5 hover:bg-accent-lime-soft transition disabled:opacity-50">
            {loading ? "Verifying…" : "Verify & Continue"}
          </button>
          {timer <= 0 && <p className="text-xs text-center text-red-400">Code expired. Please sign up again.</p>}
        </form>
      )}
    </main>
  );
}