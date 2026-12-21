import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Eye, MessageSquareText, Phone, ShieldCheck, UserRoundX, X } from "lucide-react";
import { VoiceForm } from "@/components/voice-form";
import { formatDate, VOICE_TOPICS } from "@/lib/project-data";
import { getApprovedVoices } from "@/lib/voices";

export const metadata: Metadata = {
  title: "Community voices",
  description: "Share a de-identified perspective on the Ankobra Blue Corridor proposal. Contributions are stored pending moderation and published only after approval.",
};

export const dynamic = "force-dynamic";

export default async function VoicesPage() {
  const approvedVoices = await getApprovedVoices();
  const topicLabels = Object.fromEntries(VOICE_TOPICS.map((topic) => [topic.value, topic.label]));

  return (
    <main>
      <section className="bg-forest text-white">
        <div className="container-shell grid items-end gap-10 py-16 lg:grid-cols-[1.1fr_.9fr] lg:py-20">
          <div>
            <p className="eyebrow m-0 text-leaf"><MessageSquareText size={14} /> Community voices</p>
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">A proposal should be answerable to people.</h1>
            <p className="mb-0 mt-6 max-w-2xl text-[15px] leading-8 text-white/60">Tell us what the project has misunderstood, what it must test, or what would make it useful. Local knowledge and disagreement are both welcome.</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/5 p-6">
            <UserRoundX size={22} className="text-leaf" />
            <h2 className="mb-0 mt-4 text-lg font-extrabold">De-identified by design</h2>
            <p className="mb-0 mt-3 text-xs leading-6 text-white/55">No public names, phone numbers, email addresses or accusations. Broad region and perspective only. Every contribution starts as pending.</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 lg:py-20">
        <div className="container-shell grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <VoiceForm />

          <aside className="space-y-5 lg:sticky lg:top-32">
            <div className="rounded-xl border border-black/10 bg-white p-6">
              <p className="eyebrow m-0 text-forest">Moderation rules</p>
              <div className="mt-5 space-y-4">
                {[
                  "Relevant to the river, cargo, livelihoods, safety, research or governance",
                  "No identifiable allegations, personal contact details or private addresses",
                  "No threats, hate, harassment, spam or instructions for illegal activity",
                  "No sensitive security or ecological information that could enable harm",
                ].map((rule) => (
                  <div key={rule} className="flex items-start gap-2">
                    <Check size={13} className="mt-1 shrink-0 text-forest" />
                    <p className="m-0 text-[11px] leading-5 text-ink/55">{rule}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-sand/70 p-6">
              <p className="eyebrow m-0 text-clay">What approval means</p>
              <p className="mb-0 mt-4 text-[11px] leading-6 text-ink/55">Approval means a contribution is suitable for publication. It does <strong>not</strong> mean the project has verified the statement or agrees with it. Published contributions are perspectives, not findings.</p>
            </div>

            <div className="rounded-xl bg-clay p-6 text-white">
              <Phone size={19} />
              <h2 className="mb-0 mt-4 text-base font-extrabold">This is not an incident hotline.</h2>
              <p className="mb-0 mt-3 text-[11px] leading-6 text-white/75">For active illegal mining, contact the Environmental Protection Authority. If anyone is in immediate danger, move to safety and contact the relevant emergency service.</p>
              <a href="tel:+233506699466" className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-white no-underline">EPA · 0506 699 466 <ArrowRight size={14} /></a>
              <p className="mb-0 mt-2 text-[10px] text-white/55">Alternate: 0506 694 760</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Moderated contributions</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What people are asking.</h2>
            </div>
            <p className="m-0 text-xs font-semibold text-ink/45">{approvedVoices.length} approved {approvedVoices.length === 1 ? "contribution" : "contributions"}</p>
          </div>

          {approvedVoices.length > 0 ? (
            <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {approvedVoices.map((voice) => (
                <article key={voice.id} className="flex flex-col rounded-xl border border-black/10 bg-cream p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-forest/8 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-forest">{topicLabels[voice.topic]}</span>
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-ink/35"><Eye size={11} /> Approved</span>
                  </div>
                  <p className="mb-0 mt-5 flex-1 text-sm leading-7 text-ink/70">“{voice.message}”</p>
                  <div className="mt-6 border-t border-black/8 pt-4">
                    <p className="m-0 text-xs font-extrabold">{voice.stakeholderGroup}</p>
                    <p className="mb-0 mt-1 text-[10px] text-ink/40">{voice.region} · {formatDate(voice.createdAt)}</p>
                    <p className="mb-0 mt-3 text-[9px] leading-4 text-ink/35">Community perspective · Not independently verified</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-9 rounded-2xl border border-dashed border-black/20 bg-cream px-6 py-14 text-center">
              <MessageSquareText size={32} className="mx-auto text-forest/40" />
              <h3 className="mb-0 mt-5 text-xl font-extrabold">No public contributions yet</h3>
              <p className="mx-auto mb-0 mt-3 max-w-md text-sm leading-7 text-ink/50">This space is intentionally empty rather than filled with invented quotes. Approved contributions will appear here after moderation.</p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-sand/55 py-16">
        <div className="container-shell grid gap-5 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6">
            <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-leaf text-forest"><Check size={17} /></span><h3 className="m-0 text-base font-extrabold">A publishable style</h3></div>
            <p className="mb-0 mt-4 text-xs leading-7 text-ink/60">“A useful pilot would need published loading times, clear responsibility for damaged cargo, and a way for smaller producers to share a boatload.”</p>
            <p className="mb-0 mt-3 text-[10px] text-ink/35">Illustrative example of a constructive contribution—not a submitted quote.</p>
          </div>
          <div className="rounded-xl bg-white p-6">
            <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-clay/10 text-clay"><X size={17} /></span><h3 className="m-0 text-base font-extrabold">Not suitable for publication</h3></div>
            <p className="mb-0 mt-4 text-xs leading-7 text-ink/60">Naming an alleged offender, sharing their phone number, or asking others to confront them. Safety and accountability require appropriate institutions, not online accusations.</p>
          </div>
        </div>
      </section>

      <section className="bg-leaf py-14">
        <div className="container-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow m-0 text-forest"><ShieldCheck size={14} /> Research with, not just about</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">Can you help design a research package?</h2>
          </div>
          <Link href="/research#join" className="btn-primary shrink-0">Offer research expertise <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
