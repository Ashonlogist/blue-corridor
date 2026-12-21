"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useState } from "react";

export function AdminSignOut() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={busy}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-bold text-white no-underline transition-colors hover:bg-white/10 disabled:opacity-60"
    >
      <LogOut size={14} /> {busy ? "Signing out…" : "Sign out"}
    </button>
  );
}
