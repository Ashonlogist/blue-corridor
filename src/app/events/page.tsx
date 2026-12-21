import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, ExternalLink, MapPin, Presentation, Users } from "lucide-react";
import { EventSubmissionForm } from "@/components/event-submission-form";
import { EVENT_FORMATS } from "@/lib/events-petitions-data";
import { getApprovedEvents } from "@/lib/events-petitions";
import { formatDate } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Events & seminars",
  description: "Proposed Blue Corridor seminars, community forums, technical briefings and reports of events related to the Ankobra research programme.",
};

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const events = await getApprovedEvents();
  const planned = events.filter((event) => event.eventStatus === "planned");
  const held = events.filter((event) => event.eventStatus === "held");

  return (
    <main>
      <section className="relative overflow-hidden bg-forest text-white">
        <div className="grid-pattern absolute inset-0" />
        <div className="container-shell relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="eyebrow m-0 text-leaf"><CalendarDays size={14} /> Events, seminars & reports</p>
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">A project people can question in public.</h1>
            <p className="mb-0 mt-6 max-w-xl text-[15px] leading-8 text-white/60">Seminars and community briefings should produce decisions, not just attendance. Here are the formats we propose, plus a moderated record of relevant events submitted by others.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#proposed" className="btn-light">See proposed formats <ArrowRight size={16} /></a>
              <a href="#share-event" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">Share an event</a>
            </div>
          </div>
          <div className="relative h-[390px] overflow-hidden rounded-[90px_20px_20px_20px] sm:h-[450px]">
            <Image src="/images/modern-river-event.jpg" alt="Concept visualisation of a modern open-air river research seminar in Ghana" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent" />
            <div className="absolute inset-x-6 bottom-6">
              <p className="m-0 text-lg font-extrabold">Modern spaces for serious local conversations.</p>
              <p className="mb-0 mt-2 text-xs leading-6 text-white/60">Concept image · No event venue, date or partner is being announced.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="container-shell grid gap-6 py-8 sm:grid-cols-3 sm:divide-x sm:divide-black/10">
          <div className="sm:pr-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Current status</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Formats proposed · dates not yet set</p>
          </div>
          <div className="sm:px-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Approved public events</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">{events.length} currently listed</p>
          </div>
          <div className="sm:pl-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Submission rule</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Moderated before publication</p>
          </div>
        </div>
      </section>

      <section id="proposed" className="scroll-mt-36 bg-cream py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Proposed Phase 0 formats</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Every gathering needs an output.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-ink/55">These are working formats to test with partners. They are not scheduled events, confirmed venues or claims of institutional participation.</p>
          </div>
          <div className="mt-11 grid gap-5 md:grid-cols-2">
            {EVENT_FORMATS.map((event) => (
              <article key={event.number} className="flex flex-col rounded-xl border border-black/10 bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="display-title text-3xl text-forest/25">{event.number}</span>
                  <span className="rounded-full bg-gold/15 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-[#765619]">{event.type}</span>
                </div>
                <h3 className="mb-0 mt-6 text-xl font-extrabold">{event.title}</h3>
                <p className="mb-0 mt-3 flex items-start gap-2 text-xs leading-6 text-ink/50"><Users size={14} className="mt-1 shrink-0 text-forest" /> {event.audience}</p>
                <p className="mb-0 mt-4 text-[13px] leading-7 text-ink/60">{event.focus}</p>
                <p className="mb-0 mt-6 border-t border-black/10 pt-4 text-[11px] font-bold leading-6 text-forest">Desired output · {event.output}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Public event record</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What is planned—and what has happened.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/45">Only approved submissions appear here. Listing does not imply Blue Corridor sponsorship or endorsement.</p>
          </div>

          <div className="mt-11">
            <h3 className="m-0 flex items-center gap-2 text-lg font-extrabold"><Clock3 size={19} className="text-forest" /> Planned & upcoming</h3>
            {planned.length > 0 ? (
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {planned.map((event) => <EventCard key={event.id} event={event} />)}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-black/20 bg-cream px-6 py-10 text-center">
                <CalendarDays size={28} className="mx-auto text-forest/35" />
                <p className="mb-0 mt-4 text-sm font-extrabold">No approved upcoming events yet</p>
                <p className="mx-auto mb-0 mt-2 max-w-md text-xs leading-6 text-ink/45">The proposed Phase 0 formats above still need partners, dates and venues. We will not fill this space with invented dates.</p>
              </div>
            )}
          </div>

          <div className="mt-12">
            <h3 className="m-0 flex items-center gap-2 text-lg font-extrabold"><CheckCircle2 size={19} className="text-forest" /> Reports from held events</h3>
            {held.length > 0 ? (
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {held.map((event) => <EventCard key={event.id} event={event} />)}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-black/20 bg-cream px-6 py-10 text-center">
                <Presentation size={28} className="mx-auto text-forest/35" />
                <p className="mb-0 mt-4 text-sm font-extrabold">No approved event reports yet</p>
                <p className="mx-auto mb-0 mt-2 max-w-md text-xs leading-6 text-ink/45">When a relevant seminar or community meeting takes place, submit a factual report for moderation.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="share-event" className="scroll-mt-36 bg-sand/55 py-20 lg:py-28">
        <div className="container-shell grid items-start gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Add to the record</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Share an event or report.</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/60">Useful for university seminars, community forums, technical briefings and public discussions relevant to river governance, galamsey, cocoa, cargo or worker transition.</p>
            <div className="mt-7 space-y-4">
              {[
                "Pending by default and reviewed before publication",
                "Planned events need a real organiser and purpose",
                "Held-event reports should say what happened and what comes next",
                "Contact emails and private details are never displayed",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={15} className="mt-1 shrink-0 text-forest" />
                  <p className="m-0 text-xs leading-6 text-ink/60">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <EventSubmissionForm />
        </div>
      </section>
    </main>
  );
}

function EventCard({ event }: { event: Awaited<ReturnType<typeof getApprovedEvents>>[number] }) {
  return (
    <article className="rounded-xl border border-black/10 bg-cream p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-forest/8 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-forest">{event.eventType}</span>
        <span className={`rounded-full px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider ${event.eventStatus === "planned" ? "bg-leaf text-forest" : "bg-sand text-ink/55"}`}>{event.eventStatus === "planned" ? "Planned" : "Held"}</span>
      </div>
      <h4 className="mb-0 mt-5 text-xl font-extrabold leading-snug">{event.title}</h4>
      <div className="mt-4 space-y-2 text-xs text-ink/50">
        {event.eventDate && <p className="m-0 flex items-center gap-2"><CalendarDays size={13} /> {formatDate(event.eventDate)}</p>}
        <p className="m-0 flex items-center gap-2"><MapPin size={13} /> {event.location}</p>
        <p className="m-0 flex items-center gap-2"><Users size={13} /> {event.organiser}</p>
      </div>
      <p className="mb-0 mt-4 text-xs leading-6 text-ink/60">{event.summary}</p>
      {event.sourceUrl && (
        <a href={event.sourceUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[11px] font-extrabold text-forest no-underline">View source or event link <ExternalLink size={12} /></a>
      )}
    </article>
  );
}
