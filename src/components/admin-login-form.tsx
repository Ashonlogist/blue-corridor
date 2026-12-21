"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, LoaderCircle, LockKeyhole } from "lucide-react";

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured) return;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Sign-in failed. Please try again.");
      setPassword("");
      // The session cookie is set by the response above; refresh so the
      // server-rendered /admin page reads it on the first navigation.
      router.push("/admin");
      router.refresh();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong.");
      setSubmitting(false);
    }
  }

  if (!configured) {
    return (
      <div className="rounded-xl border border-clay/25 bg-clay/8 p-5">
        <div className="flex items-start gap-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-clay" />
          <div>
            <p className="m-0 text-sm font-extrabold text-clay">Admin access is not configured</p>
            <p className="mb-0 mt-2 text-xs leading-6 text-ink/60">
              Set <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px]">ADMIN_PASSWORD</code> in your environment variables (minimum 8 characters), then restart the app. For the Netlify site, add it under Site configuration → Environment variables.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="admin-password" className="field-label">Admin password</label>
      <div className="relative">
        <LockKeyhole size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35" />
        <input
          id="admin-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="field !pl-10"
          autoComplete="current-password"
          required
          autoFocus
          placeholder="Enter your password"
        />
      </div>

      {error && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-clay/25 bg-clay/8 p-4 text-xs leading-6 text-clay">
          <AlertCircle size={15} className="mt-0.5 shrink-0" /> {error}
        </div>
      )}

      <button type="submit" disabled={submitting} className="btn-primary mt-5 w-full">
        {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Signing in…</> : <>Open admin console <ArrowRight size={16} /></>}
      </button>
      <p className="mb-0 mt-4 text-[10px] leading-5 text-ink/40">
        Session lasts 8 hours. The password is read from the environment, never stored in the code or database.
      </p>
    </form>
  );
}
