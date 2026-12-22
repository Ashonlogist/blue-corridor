import type { Metadata } from "next";
import { ConceptFigure } from "@/components/concept-figure";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, ExternalLink, MapPin, Presentation, Users } from "lucide-react";
import { EventSubmissionForm } from "@/components/event-submission-form";
import { EVENT_FORMATS } from "@/lib/events-petitions-data";
import { getApprovedEvents } from "@/lib/events-petitions";
import { formatDate } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Events & seminars",
  description: "Explore Phase 0 workshop plans, find community event listings and submit a seminar or meeting report.",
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
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">Conversations about the Ankobra.</h1>
            <p className="mb-0 mt-6 max-w-xl text-[15px] leading-8 text-white/60">Explore four workshop ideas for Phase 0, from worker pay to dock design. The public calendar and meeting reports below are for events shared by community groups, universities and other organisers.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#proposed" className="btn-light">See proposed formats <ArrowRight size={16} /></a>
              <a href="#share-event" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">Share an event</a>
            </div>
          </div>
          <ConceptFigure
            src="/images/modern-river-event.jpg"
            alt="A facilitator discusses a scale model with participants beneath a high roof overlooking the river"
            subject="Workshop design"
            title="A river model at the centre of the room."
            caption="A shared model gives boatbuilders, traders and residents a way to compare landing points and discuss how cargo would reach the quay."
            priority
          />
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="container-shell grid gap-6 py-8 sm:grid-cols-3 sm:divide-x sm:divide-black/10">
          <div className="sm:pr-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Phase 0 workshops</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Proposed formats · dates to be set</p>
          </div>
          <div className="sm:px-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Approved public events</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">{events.length} currently listed</p>
          </div>
          <div className="sm:pl-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Event listings</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Moderated before publication</p>
          </div>
        </div>
      </section>

      <section id="proposed" className="scroll-mt-36 bg-cream py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Proposed Phase 0 formats</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Four topics for discussion.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-ink/55">Each outline identifies who to invite, what to discuss and what participants could take away.</p>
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
                <p className="mb-0 mt-6 border-t border-black/10 pt-4 text-[11px] font-bold leading-6 text-forest">Workshop goal · {event.output}</p>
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
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Community calendar and reports.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/45">Each listing names its organiser. Moderators review submissions for relevance before publication.</p>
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
                <p className="mb-0 mt-4 text-sm font-extrabold">No upcoming events listed</p>
                <p className="mx-auto mb-0 mt-2 max-w-md text-xs leading-6 text-ink/45">Planning a seminar or community forum? Send the organiser, location and purpose using the form below.</p>
              </div>
            )}
          </div>

          <div className="mt-12">
            <h3 className="m-0 flex items-center gap-2 text-lg font-extrabold"><CheckCircle2 size={19} className="text-forest" /> Past event reports</h3>
            {held.length > 0 ? (
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {held.map((event) => <EventCard key={event.id} event={event} />)}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-black/20 bg-cream px-6 py-10 text-center">
                <Presentation size={28} className="mx-auto text-forest/35" />
                <p className="mb-0 mt-4 text-sm font-extrabold">No meeting reports published yet</p>
                <p className="mx-auto mb-0 mt-2 max-w-md text-xs leading-6 text-ink/45">Share the date, discussion points and next steps from a meeting you attended.</p>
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
                "Include a public source link when available",
                "Name the organiser and describe the audience",
                "For past events, include the date and decisions",
                "Keep personal details out of the public description",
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
