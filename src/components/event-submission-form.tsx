"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CalendarCheck, Check, Copy, LoaderCircle } from "lucide-react";
import { EVENT_STATUSES, EVENT_TYPES } from "@/lib/events-petitions-data";

const INITIAL = {
  title: "",
  eventType: "",
  eventStatus: "planned",
  eventDate: "",
  location: "",
  organiser: "",
  summary: "",
  sourceUrl: "",
  contactEmail: "",
  accuracy: false,
};

export function EventSubmissionForm() {
  const [form, setForm] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [referenceCode, setReferenceCode] = useState("");
  const [copied, setCopied] = useState(false);

  function update<K extends keyof typeof INITIAL>(key: K, value: (typeof INITIAL)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The event could not be submitted. Please try again.");
      setReferenceCode(data.event.referenceCode);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(referenceCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (referenceCode) {
    return (
      <div className="rounded-2xl border border-forest/15 bg-white p-8 text-center card-shadow">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-leaf text-forest"><Check size={26} /></span>
        <p className="eyebrow mx-auto mt-6 text-forest">Submitted for moderation</p>
        <h3 className="display-title mb-0 mt-4 text-3xl">Thank you for sharing the event.</h3>
        <p className="mx-auto mb-0 mt-4 max-w-md text-sm leading-7 text-ink/55">It will stay hidden until approved. Approval only confirms that it is suitable for publication; it does not mean the project organised or endorses the event.</p>
        <div className="mx-auto mt-6 flex max-w-sm items-center justify-between gap-3 rounded-lg border border-dashed border-forest/30 bg-cream px-5 py-4">
          <div className="text-left">
            <p className="m-0 text-[9px] font-extrabold uppercase tracking-wider text-ink/40">Reference</p>
            <p className="mb-0 mt-1 font-mono text-lg font-bold text-forest">{referenceCode}</p>
          </div>
          <button type="button" onClick={copyReference} className="inline-flex items-center gap-2 rounded-md bg-forest px-3 py-2 text-xs font-bold text-white">
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <button type="button" onClick={() => { setForm(INITIAL); setReferenceCode(""); }} className="btn-secondary mt-7">Submit another event</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-black/10 bg-white p-4 card-shadow sm:p-8">
      <p className="eyebrow m-0 text-clay">Share a seminar or report</p>
      <h3 className="mb-0 mt-3 text-2xl font-extrabold tracking-[-0.03em]">Add an event to the project record.</h3>
      <p className="mb-0 mt-3 text-xs leading-6 text-ink/50">For a planned briefing or a seminar that has already happened. Contact details are used only for moderation and are never published.</p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="event-title" className="field-label">Event title <span className="text-clay">*</span></label>
          <input id="event-title" value={form.title} onChange={(event) => update("title", event.target.value)} className="field" minLength={8} maxLength={180} required />
        </div>
        <div>
          <label htmlFor="event-type" className="field-label">Format <span className="text-clay">*</span></label>
          <select id="event-type" value={form.eventType} onChange={(event) => update("eventType", event.target.value)} className="field" required>
            <option value="" disabled>Choose a format</option>
            {EVENT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="event-status" className="field-label">Status <span className="text-clay">*</span></label>
          <select id="event-status" value={form.eventStatus} onChange={(event) => update("eventStatus", event.target.value)} className="field" required>
            {EVENT_STATUSES.map((status) => <option key={status} value={status}>{status === "planned" ? "Planned / upcoming" : "Already held"}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="event-date" className="field-label">Event date {form.eventStatus === "held" ? <span className="text-clay">*</span> : <span className="font-normal text-ink/35">(optional)</span>}</label>
          <input id="event-date" type="date" value={form.eventDate} onChange={(event) => update("eventDate", event.target.value)} className="field" required={form.eventStatus === "held"} />
        </div>
        <div>
          <label htmlFor="event-location" className="field-label">Venue, district or online platform <span className="text-clay">*</span></label>
          <input id="event-location" value={form.location} onChange={(event) => update("location", event.target.value)} className="field" minLength={3} maxLength={180} required />
        </div>
        <div>
          <label htmlFor="event-organiser" className="field-label">Organiser or host <span className="text-clay">*</span></label>
          <input id="event-organiser" value={form.organiser} onChange={(event) => update("organiser", event.target.value)} className="field" minLength={2} maxLength={160} required />
        </div>
        <div>
          <label htmlFor="event-contact" className="field-label">Moderation contact email <span className="text-clay">*</span></label>
          <input id="event-contact" type="email" value={form.contactEmail} onChange={(event) => update("contactEmail", event.target.value)} className="field" maxLength={180} autoComplete="email" required />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="event-summary" className="field-label">Purpose, key topics or event report <span className="text-clay">*</span></label>
          <textarea id="event-summary" value={form.summary} onChange={(event) => update("summary", event.target.value)} className="field" minLength={40} maxLength={1400} required placeholder="For a planned event: who it is for and what it should produce. For a past event: what was discussed and what happened next." />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="event-source" className="field-label">Public source or event link <span className="font-normal text-ink/35">(optional)</span></label>
          <input id="event-source" type="url" value={form.sourceUrl} onChange={(event) => update("sourceUrl", event.target.value)} className="field" placeholder="https://…" />
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl bg-cream p-4">
        <input type="checkbox" checked={form.accuracy} onChange={(event) => update("accuracy", event.target.checked)} required className="mt-1 size-4 shrink-0 accent-[#103d43]" />
        <span className="text-[11px] leading-5 text-ink/60">I confirm these details are accurate to the best of my knowledge. I understand that submission does not mean the Blue Corridor project organised, funded or endorsed the event. <span className="text-clay">*</span></span>
      </label>

      {error && <div role="alert" className="mt-5 rounded-lg border border-clay/25 bg-clay/8 p-4 text-xs leading-6 text-clay">{error}</div>}

      <button type="submit" disabled={submitting} className="btn-primary mt-7 w-full sm:w-auto">
        {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Submitting…</> : <>Submit for moderation <ArrowRight size={16} /></>}
      </button>
      <p className="mb-0 mt-4 flex items-center gap-2 text-[10px] text-ink/35"><CalendarCheck size={12} /> Pending by default · Contact email never displayed</p>
    </form>
  );
}
