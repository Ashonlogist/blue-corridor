"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Check, Eye, MapPin, RotateCcw, Users, X } from "lucide-react";
import type { EventRow, VoiceRow } from "@/db/schema";
import { formatDate } from "@/lib/project-data";

type Action = "approve" | "reject" | "reopen";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-gold/20 text-[#765619]",
  approved: "bg-leaf text-forest",
  rejected: "bg-clay/12 text-clay",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  approved: "Published",
  rejected: "Rejected",
};

function actionLabel(action: Action, current: string) {
  if (action === "approve") return current === "pending" ? "Publish" : "Restore";
  if (action === "reject") return current === "approved" ? "Unpublish" : "Reject";
  return "Reopen";
}

export function AdminReviewPanel({
  title,
  kind,
  items,
  emptyMessage,
}: {
  title: string;
  kind: "voice" | "event";
  items: Array<VoiceRow | EventRow>;
  emptyMessage: string;
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function apply(entityId: number, action: Action) {
    setBusyId(entityId);
    setError("");
    try {
      const response = await fetch("/api/admin/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entityType: kind, entityId, action }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Action failed.");
      router.refresh();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Action failed.");
    } finally {
      setBusyId(null);
    }
  }

  const pendingCount = items.filter((item) => item.status === "pending").length;

  return (
    <section className="min-w-0 rounded-2xl border border-black/10 bg-white">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-cream px-6 py-5">
        <div className="flex items-center gap-3">
          {kind === "voice" ? <Users size={18} className="text-forest" /> : <CalendarDays size={18} className="text-forest" />}
          <h2 className="m-0 text-base font-extrabold">{title}</h2>
        </div>
        <span className={`rounded-full px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider ${pendingCount > 0 ? "bg-clay text-white" : "bg-sand text-ink/45"}`}>
          {pendingCount} pending
        </span>
      </header>

      {error && (
        <div role="alert" className="mx-6 mt-5 rounded-lg border border-clay/25 bg-clay/8 p-4 text-xs leading-6 text-clay">{error}</div>
      )}

      <div className="divide-y divide-black/8">
        {items.length === 0 ? (
          <p className="m-0 px-6 py-10 text-center text-xs leading-6 text-ink/45">{emptyMessage}</p>
        ) : (
          items.map((item) => {
            const isVoice = kind === "voice";
            const voice = isVoice ? (item as VoiceRow) : null;
            const event = !isVoice ? (item as EventRow) : null;
            return (
              <article key={item.id} className="p-4 [overflow-wrap:anywhere] sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider ${STATUS_STYLES[item.status] ?? "bg-sand text-ink/50"}`}>
                        {STATUS_LABELS[item.status] ?? item.status}
                      </span>
                      <span className="font-mono text-[10px] text-ink/35">{item.referenceCode}</span>
                    </div>
                    <h3 className="mb-0 mt-3 text-sm font-extrabold leading-snug">
                      {voice ? `${voice.stakeholderGroup} · ${voice.region}` : event?.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-ink/40">
                      <span>{formatDate(item.createdAt.toISOString())}</span>
                      {event && <span className="inline-flex min-w-0 items-center gap-1"><MapPin size={10} /> {event.location}</span>}
                      {voice && <span className="uppercase tracking-wider">{voice.topic}</span>}
                      {event && <span>{event.eventType}</span>}
                    </div>
                  </div>
                  <div className="flex max-w-full flex-wrap gap-2">
                    {item.status !== "approved" && (
                      <button
                        type="button"
                        onClick={() => apply(item.id, "approve")}
                        disabled={busyId === item.id}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-forest px-3 py-2 text-[11px] font-bold text-white disabled:opacity-60"
                      >
                        <Check size={13} /> {actionLabel("approve", item.status)}
                      </button>
                    )}
                    {item.status !== "rejected" && (
                      <button
                        type="button"
                        onClick={() => apply(item.id, "reject")}
                        disabled={busyId === item.id}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-clay/40 px-3 py-2 text-[11px] font-bold text-clay disabled:opacity-60"
                      >
                        <X size={13} /> {actionLabel("reject", item.status)}
                      </button>
                    )}
                    {item.status !== "pending" && (
                      <button
                        type="button"
                        onClick={() => apply(item.id, "reopen")}
                        disabled={busyId === item.id}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-black/15 px-3 py-2 text-[11px] font-bold text-ink/60 disabled:opacity-60"
                      >
                        <RotateCcw size={13} /> {actionLabel("reopen", item.status)}
                      </button>
                    )}
                  </div>
                </div>

                <p className="mb-0 mt-4 line-clamp-4 whitespace-pre-line text-xs leading-6 text-ink/60">
                  {voice ? voice.message : event?.summary}
                </p>

                {event?.contactEmail && (
                  <p className="mb-0 mt-3 text-xs leading-5 text-ink/55">
                    <Eye size={12} className="mr-1 inline" /> Private moderation contact: <span className="break-all font-mono">{event.contactEmail}</span> — never shown publicly.
                  </p>
                )}
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
