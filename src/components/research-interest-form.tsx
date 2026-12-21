"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { REGIONS, RESEARCH_INTERESTS, type Region, type ResearchInterest } from "@/lib/project-data";

const ROLES = [
  "Community member",
  "Cocoa or food producer",
  "Boat operator / builder",
  "Researcher / student",
  "Civil society organisation",
  "Public institution",
  "Potential research funder",
  "Other",
] as const;

type InterestFormState = {
  name: string;
  email: string;
  organisation: string;
  role: string;
  region: Region | "";
  interest: ResearchInterest | "";
  message: string;
  consent: boolean;
};

const INITIAL_STATE: InterestFormState = {
  name: "",
  email: "",
  organisation: "",
  role: "",
  region: "",
  interest: "",
  message: "",
  consent: false,
};

export function ResearchInterestForm() {
  const [form, setForm] = useState<InterestFormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  function update<K extends keyof InterestFormState>(key: K, value: InterestFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/research-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Your interest could not be saved. Please try again.");
      setCompleted(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (completed) {
    return (
      <div className="rounded-2xl border border-forest/15 bg-white p-8 text-center card-shadow sm:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-leaf text-forest"><Check size={26} /></span>
        <p className="eyebrow mx-auto mt-6 text-forest">Interest recorded</p>
        <h3 className="display-title mb-0 mt-4 text-3xl">Thank you for offering to help test the idea.</h3>
        <p className="mx-auto mb-0 mt-4 max-w-md text-sm leading-7 text-ink/55">Your details have been saved for project follow-up. This form does not confirm a partnership, funding or a place on a research team.</p>
        <button type="button" onClick={() => { setForm(INITIAL_STATE); setCompleted(false); }} className="btn-secondary mt-7">Add another interest</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-black/10 bg-white p-4 card-shadow sm:p-8">
      <p className="eyebrow m-0 text-clay">Research collaboration</p>
      <h3 className="mb-0 mt-3 text-2xl font-extrabold tracking-[-0.03em]">Bring your knowledge—or your challenge.</h3>
      <p className="mb-0 mt-3 text-xs leading-6 text-ink/50">Local knowledge is as important as technical expertise. Required fields are marked with an asterisk.</p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="interest-name" className="field-label">Your name <span className="text-clay">*</span></label>
          <input id="interest-name" value={form.name} onChange={(event) => update("name", event.target.value)} className="field" minLength={2} maxLength={140} autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="interest-email" className="field-label">Email address <span className="text-clay">*</span></label>
          <input id="interest-email" type="email" value={form.email} onChange={(event) => update("email", event.target.value)} className="field" maxLength={180} autoComplete="email" required />
        </div>
        <div>
          <label htmlFor="interest-org" className="field-label">Organisation <span className="font-normal text-ink/35">(optional)</span></label>
          <input id="interest-org" value={form.organisation} onChange={(event) => update("organisation", event.target.value)} className="field" maxLength={180} autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="interest-role" className="field-label">Your role <span className="text-clay">*</span></label>
          <select id="interest-role" value={form.role} onChange={(event) => update("role", event.target.value)} className="field" required>
            <option value="" disabled>Select your role</option>
            {ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="interest-region" className="field-label">Your region <span className="text-clay">*</span></label>
          <select id="interest-region" value={form.region} onChange={(event) => update("region", event.target.value as Region)} className="field" required>
            <option value="" disabled>Select a region</option>
            {REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="interest-area" className="field-label">Main area of interest <span className="text-clay">*</span></label>
          <select id="interest-area" value={form.interest} onChange={(event) => update("interest", event.target.value as ResearchInterest)} className="field" required>
            <option value="" disabled>Choose an area</option>
            {RESEARCH_INTERESTS.map((interest) => <option key={interest} value={interest}>{interest}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="interest-message" className="field-label">What would you like to contribute or question? <span className="font-normal text-ink/35">(optional)</span></label>
        <textarea id="interest-message" value={form.message} onChange={(event) => update("message", event.target.value)} className="field" maxLength={1200} placeholder="A dataset, field method, local question, critique or possible partnership…" />
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3">
        <input type="checkbox" checked={form.consent} onChange={(event) => update("consent", event.target.checked)} required className="mt-1 size-4 shrink-0 accent-[#103d43]" />
        <span className="text-[11px] leading-5 text-ink/60">I agree that the project may store these details to respond to my research interest. I understand this is a student-led concept, not a funding or employment application. <span className="text-clay">*</span></span>
      </label>

      {error && <div role="alert" className="mt-5 rounded-lg border border-clay/25 bg-clay/8 p-4 text-xs leading-6 text-clay">{error}</div>}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 max-w-xs text-[10px] leading-5 text-ink/40">Your details are not published. See the privacy page for storage and moderation limits.</p>
        <button type="submit" disabled={submitting} className="btn-primary shrink-0">
          {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Saving…</> : <>Register interest <ArrowRight size={16} /></>}
        </button>
      </div>
    </form>
  );
}
