"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Check, Copy, LoaderCircle, LockKeyhole, ShieldCheck } from "lucide-react";
import { REGIONS, STAKEHOLDER_GROUPS, VOICE_TOPICS, type Region, type StakeholderGroup, type VoiceTopic } from "@/lib/project-data";

type VoiceFormState = {
  stakeholderGroup: StakeholderGroup | "";
  region: Region | "";
  topic: VoiceTopic | "";
  message: string;
  noIdentifiers: boolean;
};

const INITIAL_STATE: VoiceFormState = {
  stakeholderGroup: "",
  region: "",
  topic: "",
  message: "",
  noIdentifiers: false,
};

export function VoiceForm() {
  const [form, setForm] = useState<VoiceFormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [referenceCode, setReferenceCode] = useState("");
  const [copied, setCopied] = useState(false);

  function update<K extends keyof VoiceFormState>(key: K, value: VoiceFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/voices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Your contribution could not be saved. Please try again.");
      setReferenceCode(data.voice.referenceCode);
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
      <div className="rounded-2xl border border-forest/15 bg-white p-8 text-center card-shadow sm:p-10">
        <span className="mx-auto grid size-15 place-items-center rounded-full bg-leaf text-forest"><Check size={28} /></span>
        <p className="eyebrow mx-auto mt-6 text-forest">Contribution pending moderation</p>
        <h3 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">Thank you for adding a perspective.</h3>
        <p className="mx-auto mb-0 mt-4 max-w-md text-sm leading-7 text-ink/55">Your contribution has been saved, but it is <strong>not public yet</strong>. It will only appear if a moderator approves it. Approval does not verify the claim as fact.</p>
        <div className="mx-auto mt-7 flex max-w-sm items-center justify-between gap-3 rounded-lg border border-dashed border-forest/30 bg-cream px-5 py-4">
          <div className="text-left">
            <p className="m-0 text-[9px] font-extrabold uppercase tracking-[0.15em] text-ink/40">Submission reference</p>
            <p className="mb-0 mt-1 font-mono text-lg font-bold tracking-wider text-forest">{referenceCode}</p>
          </div>
          <button type="button" onClick={copyReference} className="inline-flex items-center gap-2 rounded-md bg-forest px-3 py-2 text-xs font-bold text-white">
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <button type="button" onClick={() => { setForm(INITIAL_STATE); setReferenceCode(""); }} className="btn-secondary mt-7">Share another perspective</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-black/10 bg-white p-4 card-shadow sm:p-8">
      <div className="flex items-start gap-3 rounded-xl bg-cream p-4">
        <LockKeyhole size={18} className="mt-0.5 shrink-0 text-forest" />
        <div>
          <p className="m-0 text-xs font-extrabold">No names, phone numbers or accusations</p>
          <p className="m-0 mt-1 text-[11px] leading-5 text-ink/50">We do not ask for your name or contact details. Do not include them in your message.</p>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="voice-group" className="field-label">Which perspective are you sharing? <span className="text-clay">*</span></label>
          <select id="voice-group" value={form.stakeholderGroup} onChange={(event) => update("stakeholderGroup", event.target.value as StakeholderGroup)} className="field" required>
            <option value="" disabled>Choose a perspective</option>
            {STAKEHOLDER_GROUPS.map((group) => <option key={group} value={group}>{group}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="voice-region" className="field-label">Broad region <span className="text-clay">*</span></label>
          <select id="voice-region" value={form.region} onChange={(event) => update("region", event.target.value as Region)} className="field" required>
            <option value="" disabled>Choose a broad region</option>
            {REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="voice-topic" className="field-label">Topic <span className="text-clay">*</span></label>
          <select id="voice-topic" value={form.topic} onChange={(event) => update("topic", event.target.value as VoiceTopic)} className="field" required>
            <option value="" disabled>What should the project learn about?</option>
            {VOICE_TOPICS.map((topic) => <option key={topic.value} value={topic.value}>{topic.label}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-end justify-between gap-4">
          <label htmlFor="voice-message" className="field-label">Your perspective, question or suggestion <span className="text-clay">*</span></label>
          <span className="mb-2 text-[10px] text-ink/35">{form.message.length}/1800</span>
        </div>
        <textarea id="voice-message" value={form.message} onChange={(event) => update("message", event.target.value)} className="field" minLength={40} maxLength={1800} required placeholder="What should the project understand, test or change? Focus on the issue rather than naming individuals." />
        <p className="mb-0 mt-2 text-[10px] leading-5 text-ink/40">Minimum 40 characters. Avoid exact home addresses, mining-site intelligence, private conversations and personal details.</p>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-black/10 p-4">
        <input type="checkbox" checked={form.noIdentifiers} onChange={(event) => update("noIdentifiers", event.target.checked)} required className="mt-1 size-4 shrink-0 accent-[#103d43]" />
        <span className="text-[11px] leading-5 text-ink/60">I confirm that this contribution contains no names, contact details, private addresses or accusations against identifiable people or organisations. <span className="text-clay">*</span></span>
      </label>

      {error && <div role="alert" className="mt-5 rounded-lg border border-clay/25 bg-clay/8 p-4 text-xs leading-6 text-clay">{error}</div>}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 max-w-xs text-[10px] leading-5 text-ink/40">By submitting, you allow the project to review and, if approved, publish this de-identified contribution.</p>
        <button type="submit" disabled={submitting} className="btn-primary shrink-0">
          {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Saving…</> : <>Submit for moderation <ArrowRight size={16} /></>}
        </button>
      </div>

      <p className="mb-0 mt-5 flex items-center justify-center gap-2 text-[10px] text-ink/35"><ShieldCheck size={12} /> Pending by default · No public submission without approval</p>
    </form>
  );
}
