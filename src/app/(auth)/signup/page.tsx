import { Suspense } from "react";
import SignupForm from "./signup-form";

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[80vh] flex items-center justify-center">
          <p className="text-foreground-muted">Loading…</p>
        </main>
      }
    >
      <SignupForm />
    </Suspense>
  );
}