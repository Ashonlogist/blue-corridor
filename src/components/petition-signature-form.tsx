"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, LoaderCircle, PenLine, ShieldCheck } from "lucide-react";
import { PETITION_REGIONS } from "@/lib/events-petitions-data";

export function PetitionSignatureForm({ slug, initialCount, targetCount }: { slug: string; initialCount: number; targetCount: number }) {
  const router = useRouter();
  const [signerName, setSignerName] = useState("");
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("");
  const [locality, setLocality] = useState("");
  const [isNamePublic, setIsNamePublic] = useState(true);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [signatureCount, setSignatureCount] = useState(initialCount);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/petitions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, signerName, email, region, locality, isNamePublic, consent }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Your signature could not be saved. Please try again.");
      setDisplayName(data.signature.displayName);
      setSignatureCount(data.signatureCount);
      router.refresh();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (displayName) {
    return (
      <div className="rounded-2xl border border-forest/15 bg-white p-7 text-center card-shadow sm:p-9">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-leaf text-forest"><Check size={26} /></span>
        <p className="eyebrow mx-auto mt-6 text-forest">Signature recorded</p>
        <h3 className="display-title mb-0 mt-4 text-3xl">Thank you, {displayName}.</h3>
        <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">This demonstration petition now has <strong>{signatureCount.toLocaleString()}</strong> {signatureCount === 1 ? "signature" : "signatures"}. It has not been submitted to a public authority.</p>
        <div className="data-bar mt-6"><span style={{ width: `${Math.min(100, (signatureCount / targetCount) * 100)}%` }} /></div>
        <p className="mb-0 mt-2 text-[10px] font-bold uppercase tracking-wider text-ink/40">{signatureCount.toLocaleString()} of {targetCount.toLocaleString()} demonstration target</p>
        <button type="button" onClick={() => { setSignerName(""); setEmail(""); setRegion(""); setLocality(""); setConsent(false); setDisplayName(""); }} className="btn-secondary mt-7">Sign with another name</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-black/10 bg-white p-4 card-shadow sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow m-0 text-clay"><PenLine size={14} /> Sign the petition</p>
          <h3 className="mb-0 mt-3 text-2xl font-extrabold">Write your name. Add your voice.</h3>
        </div>
        <span className="rounded-full bg-leaf/50 px-3 py-2 text-[10px] font-extrabold text-forest">2 minutes</span>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="signer-name" className="field-label">Full name <span className="text-clay">*</span></label>
          <input id="signer-name" value={signerName} onChange={(event) => setSignerName(event.target.value)} className="field" minLength={2} maxLength={140} autoComplete="name" required placeholder="Your full name" />
          <p className="mb-0 mt-2 text-[10px] leading-5 text-ink/40">Only your first name and last initial are shown publicly, unless you choose to hide your name.</p>
        </div>
        <div>
          <label htmlFor="signer-region" className="field-label">Broad location <span className="text-clay">*</span></label>
          <select id="signer-region" value={region} onChange={(event) => setRegion(event.target.value)} className="field" required>
            <option value="" disabled>Choose a region</option>
            {PETITION_REGIONS.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="signer-locality" className="field-label">Town or community <span className="font-normal text-ink/35">(optional)</span></label>
          <input id="signer-locality" value={locality} onChange={(event) => setLocality(event.target.value)} className="field" maxLength={120} placeholder="General location only" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="signer-email" className="field-label">Email <span className="font-normal text-ink/35">(optional, private, helps prevent duplicates)</span></label>
          <input id="signer-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="field" maxLength={180} autoComplete="email" placeholder="you@example.com" />
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl bg-cream p-4">
        <input type="checkbox" checked={isNamePublic} onChange={(event) => setIsNamePublic(event.target.checked)} className="mt-1 size-4 shrink-0 accent-[#103d43]" />
        <span className="text-[11px] leading-5 text-ink/60">Show my shortened name, broad location and signing date on the public signature list. My email and full name will not be displayed.</span>
      </label>
      <label className="mt-4 flex cursor-pointer items-start gap-3">
        <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required className="mt-1 size-4 shrink-0 accent-[#103d43]" />
        <span className="text-[11px] leading-5 text-ink/60">I have read and support the petition statement. I understand this is a demonstration petition and has not been submitted to a public authority. <span className="text-clay">*</span></span>
      </label>

      {error && <div role="alert" className="mt-5 rounded-lg border border-clay/25 bg-clay/8 p-4 text-xs leading-6 text-clay">{error}</div>}

      <button type="submit" disabled={submitting} className="btn-primary mt-7 w-full">
        {submitting ? <><LoaderCircle size={17} className="animate-spin" /> Signing…</> : <>Sign this petition <ArrowRight size={17} /></>}
      </button>
      <p className="mb-0 mt-4 flex items-center justify-center gap-2 text-[10px] text-ink/35"><ShieldCheck size={12} /> Email stays private · Public name is shortened · No ID number collected</p>
    </form>
  );
}
