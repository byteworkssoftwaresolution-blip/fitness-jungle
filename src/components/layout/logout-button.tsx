"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { useToast } from "@/components/ui/toast";

export default function LogoutButton() {
  const router = useRouter();
  const toast = useToast();

  async function handleLogout() {
    await authClient.signOut();
    toast.show("Logged out successfully.", "success");
    router.push("/");
    router.refresh();
  }

  return (
    <button onClick={handleLogout} className="text-foreground-muted hover:text-red-400 transition-colors">
      Logout
    </button>
  );
}