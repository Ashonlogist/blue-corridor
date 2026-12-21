import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { count, desc, eq, inArray } from "drizzle-orm";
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
import { logDatabaseError } from "@/db/diagnostics";
import { adminAudit, events, petitions, petitionSignatures, voices } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { DEMO_PETITION } from "@/lib/events-petitions-data";
import { formatDate } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Admin console",
  description: "Moderation console for community voices and event submissions.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const STATUSES = ["pending", "approved", "rejected"] as const;

async function loadDashboard() {
  const db = getDb();
  return Promise.all([
    db.select({ status: voices.status, count: count() }).from(voices).where(inArray(voices.status, STATUSES)).groupBy(voices.status),
    db.select({ status: events.status, count: count() }).from(events).where(inArray(events.status, STATUSES)).groupBy(events.status),
    db.select().from(voices).where(inArray(voices.status, STATUSES)).orderBy(desc(voices.createdAt)).limit(12),
    db.select().from(events).where(inArray(events.status, STATUSES)).orderBy(desc(events.createdAt)).limit(12),
    db.select().from(voices).where(inArray(voices.status, ["pending", "approved"])).orderBy(desc(voices.createdAt)).limit(6),
    db.select().from(events).where(inArray(events.status, ["pending", "approved"])).orderBy(desc(events.createdAt)).limit(6),
    db.select().from(adminAudit).orderBy(desc(adminAudit.createdAt)).limit(8),
    db.select({ total: count() })
      .from(petitionSignatures)
      .innerJoin(petitions, eq(petitionSignatures.petitionId, petitions.id))
      .where(eq(petitions.slug, DEMO_PETITION.slug)),
  ]);
}

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const data = await loadDashboard().catch((error: unknown) => {
    logDatabaseError("admin dashboard", error);
    return null;
  });
  if (!data) {
    return (
      <main className="min-h-[55vh] bg-sand/45 py-10">
        <section className="container-shell rounded-2xl bg-forest p-6 text-white sm:p-9">
          <p className="eyebrow m-0 text-leaf"><ShieldCheck size={14} /> Admin console · signed in</p>
          <h1 className="display-title mt-5 text-3xl sm:text-4xl">Moderation data is unavailable.</h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">Your sign-in worked, but the console couldn’t read its records. Check the Worker’s database connection and schema, then try again.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <form action="/admin" method="get"><button type="submit" className="btn-light">Try again</button></form>
            <AdminSignOut />
          </div>
        </section>
      </main>
    );
  }

  const [voiceCounts, eventCounts, pendingVoices, pendingEvents, publishedVoices, publishedEvents, auditRows, signatures] = data;
  const countIn = (rows: typeof voiceCounts, status: string) => rows.find((row) => row.status === status)?.count ?? 0;

  const stats = [
    { label: "Voices pending", value: countIn(voiceCounts, "pending"), icon: MessageSquareText, tone: "text-clay" },
    { label: "Voices published", value: countIn(voiceCounts, "approved"), icon: FileCheck2, tone: "text-forest" },
    { label: "Events pending", value: countIn(eventCounts, "pending"), icon: CalendarCheck, tone: "text-clay" },
    { label: "Events published", value: countIn(eventCounts, "approved"), icon: Handshake, tone: "text-forest" },
    { label: "Petition signatures", value: signatures[0].total, icon: ScrollText, tone: "text-forest" },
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
            <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-bold text-white no-underline hover:bg-white/10">
              Public site <ArrowUpRight size={14} />
            </Link>
            <AdminSignOut />
          </div>
        </header>

        <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <article key={stat.label} className="min-w-0 rounded-xl border border-black/10 bg-white p-4 last:col-span-2 sm:p-5 lg:last:col-span-1">
                <Icon size={18} className={stat.tone} />
                <p className="display-title mb-0 mt-4 text-4xl">{stat.value}</p>
                <p className="mb-0 mt-1 text-[10px] font-extrabold uppercase tracking-wider text-ink/45">{stat.label}</p>
              </article>
            );
          })}
        </section>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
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

        <div className="mt-6 grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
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
                    <div className="min-w-0 [overflow-wrap:anywhere]">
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
          Sessions expire after 8 hours. Sign out when you finish moderating.
        </p>
      </div>
    </main>
  );
}
