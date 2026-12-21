import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { count, desc, inArray } from "drizzle-orm";
import {
  ArrowUpRight,
  CalendarCheck,
  FileCheck2,
  Handshake,
  MessageSquareText,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { AdminReviewPanel } from "@/components/admin-review-panel";
import { AdminSignOut } from "@/components/admin-sign-out";
import { getDb } from "@/db";
import { adminAudit, events, voices } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { DEMO_PETITION } from "@/lib/events-petitions-data";
import { ensureDemoPetition, getPetitionBySlug, getPetitionStats } from "@/lib/events-petitions";
import { formatDate } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Admin console",
  description: "Moderation console for community voices and event submissions.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const STATUSES = ["pending", "approved", "rejected"] as const;

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  await ensureDemoPetition();
  const db = getDb();

  const [
    voiceCounts,
    eventCounts,
    pendingVoices,
    pendingEvents,
    publishedVoices,
    publishedEvents,
    auditRows,
    petition,
  ] = await Promise.all([
    db.select({ status: voices.status, count: count() }).from(voices).where(inArray(voices.status, STATUSES)).groupBy(voices.status),
    db.select({ status: events.status, count: count() }).from(events).where(inArray(events.status, STATUSES)).groupBy(events.status),
    db.select().from(voices).where(inArray(voices.status, STATUSES)).orderBy(desc(voices.createdAt)).limit(12),
    db.select().from(events).where(inArray(events.status, STATUSES)).orderBy(desc(events.createdAt)).limit(12),
    db.select().from(voices).where(inArray(voices.status, ["pending", "approved"])).orderBy(desc(voices.createdAt)).limit(6),
    db.select().from(events).where(inArray(events.status, ["pending", "approved"])).orderBy(desc(events.createdAt)).limit(6),
    db.select().from(adminAudit).orderBy(desc(adminAudit.createdAt)).limit(8),
    getPetitionBySlug(DEMO_PETITION.slug),
  ]);

  const signatureTotal = petition ? await getPetitionStats(petition.id) : { signatureCount: 0 };

  const countIn = (rows: typeof voiceCounts, status: string) => rows.find((row) => row.status === status)?.count ?? 0;

  const stats = [
    { label: "Voices pending", value: countIn(voiceCounts, "pending"), icon: MessageSquareText, tone: "text-clay" },
    { label: "Voices published", value: countIn(voiceCounts, "approved"), icon: FileCheck2, tone: "text-forest" },
    { label: "Events pending", value: countIn(eventCounts, "pending"), icon: CalendarCheck, tone: "text-clay" },
    { label: "Events published", value: countIn(eventCounts, "approved"), icon: Handshake, tone: "text-forest" },
    { label: "Petition signatures", value: signatureTotal.signatureCount, icon: ScrollText, tone: "text-forest" },
  ];

  return (
    <main className="min-h-[calc(100vh-112px)] bg-sand/45">
      <div className="container-shell py-9">
        <header className="flex flex-wrap items-start justify-between gap-5 rounded-2xl bg-forest p-6 text-white sm:p-8">
          <div>
            <p className="eyebrow m-0 text-leaf"><ShieldCheck size={14} /> Admin console · signed in</p>
            <h1 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">Moderate the public record.</h1>
            <p className="mb-0 mt-3 max-w-2xl text-xs leading-6 text-white/55">
              Voices and events are hidden until published. Private contact emails are visible here only, and every action is logged below.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-bold text-white no-underline hover:bg-white/10">
              Public site <ArrowUpRight size={14} />
            </Link>
            <AdminSignOut />
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <article key={stat.label} className="rounded-xl border border-black/10 bg-white p-5">
                <Icon size={18} className={stat.tone} />
                <p className="display-title mb-0 mt-4 text-4xl">{stat.value}</p>
                <p className="mb-0 mt-1 text-[10px] font-extrabold uppercase tracking-wider text-ink/45">{stat.label}</p>
              </article>
            );
          })}
        </section>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-2">
          <AdminReviewPanel
            title="Community voices"
            kind="voice"
            items={pendingVoices}
            emptyMessage="No submissions yet. New community voices will appear here as soon as they are sent."
          />
          <AdminReviewPanel
            title="Events & reports"
            kind="event"
            items={pendingEvents}
            emptyMessage="No event submissions yet. Planned seminars and reports from past events will appear here."
          />
        </div>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-2">
          <section className="rounded-2xl border border-black/10 bg-white">
            <header className="border-b border-black/10 bg-cream px-6 py-5">
              <h2 className="m-0 text-base font-extrabold">Recently active on the public site</h2>
            </header>
            <div className="divide-y divide-black/8">
              {[...publishedVoices.map((item) => ({ kind: "voice" as const, item })), ...publishedEvents.map((item) => ({ kind: "event" as const, item }))]
                .slice(0, 8)
                .map(({ kind, item }) => (
                  <div key={`${kind}-${item.id}`} className="flex items-start justify-between gap-4 px-6 py-4">
                    <div className="min-w-0">
                      <p className="m-0 truncate text-xs font-extrabold">
                        {kind === "voice" ? item.message.slice(0, 70) : item.title}
                      </p>
                      <p className="mb-0 mt-1 text-[10px] text-ink/40">
                        {kind === "voice" ? "Voice" : "Event"} · {item.status === "approved" ? "Published" : "Pending"} · {formatDate(item.createdAt.toISOString())}
                      </p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase ${item.status === "approved" ? "bg-leaf text-forest" : "bg-gold/20 text-[#765619]"}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
            </div>
            <div className="border-t border-black/10 px-6 py-4">
              <Link href="/voices" className="text-[11px] font-extrabold text-forest no-underline">View public voices →</Link>
              <span className="mx-3 text-ink/20">|</span>
              <Link href="/events" className="text-[11px] font-extrabold text-forest no-underline">View public events →</Link>
            </div>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white">
            <header className="border-b border-black/10 bg-cream px-6 py-5">
              <h2 className="m-0 text-base font-extrabold">Moderation audit log</h2>
            </header>
            <div className="divide-y divide-black/8">
              {auditRows.length === 0 ? (
                <p className="m-0 px-6 py-10 text-center text-xs leading-6 text-ink/45">
                  No moderation actions yet. Publishing, rejecting or reopening a submission will record it here.
                </p>
              ) : (
                auditRows.map((entry) => (
                  <div key={entry.id} className="flex items-start justify-between gap-4 px-6 py-4">
                    <div>
                      <p className="m-0 text-xs font-extrabold capitalize">
                        {entry.action} {entry.entityType} #{entry.entityId}
                      </p>
                      {entry.detail && <p className="mb-0 mt-1 text-[10px] leading-5 text-ink/45">{entry.detail}</p>}
                    </div>
                    <span className="shrink-0 text-[10px] text-ink/35">{formatDate(entry.createdAt.toISOString())}</span>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <p className="mb-0 mt-6 text-[10px] leading-5 text-ink/40">
          Session expires after 8 hours. Change the password with the <code className="rounded bg-white px-1.5 py-0.5 font-mono">ADMIN_PASSWORD</code> environment variable and restart; use a separate <code className="rounded bg-white px-1.5 py-0.5 font-mono">SESSION_SECRET</code> to sign cookies. Deleting or editing this variable never deletes stored submissions.
        </p>
      </div>
    </main>
  );
}
