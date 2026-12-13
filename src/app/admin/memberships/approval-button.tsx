"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { approveMembership } from "@/actions/admin/memberships";
import { useToast } from "@/components/ui/toast";

export default function ApprovalButton({ id }: { id: string }) {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  async function handleApprove() {
    setLoading(true);
    const res = await approveMembership(id);
    setLoading(false);

    if (res.ok) {
      toast.show("Membership approved.", "success");
      router.refresh();
    } else {
      toast.show("Failed to approve.", "error");
    }
  }

  return (
    <button 
      onClick={handleApprove} 
      disabled={loading}
      className="w-full md:w-auto rounded-full bg-accent-lime text-background font-semibold px-6 py-2.5 text-sm hover:bg-accent-lime-soft transition disabled:opacity-50"
    >
      {loading ? "Approving..." : "Approve"}
    </button>
  );
}