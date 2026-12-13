import { Suspense } from "react";
import ApplyForm from "./apply-form";

export default function ApplyPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center">
          <p className="text-foreground-muted">Loading…</p>
        </main>
      }
    >
      <ApplyForm />
    </Suspense>
  );
}