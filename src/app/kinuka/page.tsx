import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Bot, Check, Handshake, LockKeyhole, ShieldAlert, Sparkles, XCircle } from "lucide-react";
import { KinukaChat } from "@/components/kinuka-chat";
import { KINUKA_KNOWLEDGE } from "@/lib/kinuka";

export const metadata: Metadata = {
  title: "Kinuka · AI assistant",
  description:
    "Kinuka, the Ankobra Blue Corridor AI assistant — a project partner concept from Galamsey Talk by Kinuka Jimbo, answering only from the project's research, evidence and safety guidance.",
};

const CAN_DO = [
  "Explain the Blue Corridor proposal and what it is not",
  "Walk through the nine Phase 0 research packages and decision gates",
  "Explain the jobs target, wages question and worker transition honestly",
  "Separate sourced facts from assumptions and planning targets",
  "Point you to the right page for events, petitions and research signup",
];

const CANNOT_DO = [
  "Report illegal mining to any authority — use the EPA hotline",
  "Collect your name, phone number, location or accusations",
  "Confirm approvals, funding, partners or job offers — none exist yet",
  "Identify people or sites, or give legal advice",
];

export default function KinukaPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-forest text-white">
        <div className="grid-pattern absolute inset-0" />
        <div className="container-shell relative grid grid-cols-1 items-center gap-6 py-8 sm:gap-12 sm:py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-16">
          <div>
            <p className="eyebrow m-0 text-leaf"><Sparkles size={14} /> AI assistant · project partner</p>
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">Meet Kinuka.</h1>
            <p className="mb-0 mt-6 max-w-xl text-[15px] leading-8 text-white/60">
              Kinuka is the project’s AI assistant. The concept comes from the <strong className="text-white">Galamsey Talk</strong> pitch by <strong className="text-white">Kinuka Jimbo</strong>, who is a partner in this project and gave permission for her name and ideas to be used here.
            </p>
            <a href="#chat" className="btn-light mt-5 lg:hidden!">Start a chat <ArrowRight size={16} /></a>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[11px] font-bold text-white/70"><Handshake size={14} /> Partner contribution, used with permission</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[11px] font-bold text-white/70"><BookOpenCheck size={14} /> Grounded in the project’s own sources</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
            <Bot size={24} className="text-leaf" />
            <h2 className="mb-0 mt-4 text-lg font-extrabold">An assistant, not an authority</h2>
            <p className="mb-0 mt-3 text-xs leading-6 text-white/55">
              Kinuka explains the project in plain language and says “I don’t know” when the knowledge base doesn’t cover something. She does not replace research, community judgement or the relevant institutions — and she is never a substitute for calling the EPA.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-6 sm:py-12 lg:py-16">
        <div className="container-shell grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
          <div id="chat" className="scroll-mt-24 sm:scroll-mt-32 lg:sticky lg:top-32 lg:col-start-2 lg:row-start-1">
            <KinukaChat />
          </div>
          <div className="space-y-6 lg:col-start-1 lg:row-start-1">
            <article className="rounded-2xl border border-black/10 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-leaf text-forest"><Check size={18} /></span>
                <h2 className="m-0 text-lg font-extrabold">What Kinuka can do</h2>
              </div>
              <ul className="mb-0 mt-5 space-y-3 pl-0">
                {CAN_DO.map((item) => (
                  <li key={item} className="flex list-none items-start gap-3 text-xs leading-6 text-ink/65">
                    <Check size={14} className="mt-1 shrink-0 text-forest" /> {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-clay/25 bg-clay/5 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-clay/12 text-clay"><XCircle size={18} /></span>
                <h2 className="m-0 text-lg font-extrabold">What Kinuka will not do</h2>
              </div>
              <ul className="mb-0 mt-5 space-y-3 pl-0">
                {CANNOT_DO.map((item) => (
                  <li key={item} className="flex list-none items-start gap-3 text-xs leading-6 text-ink/65">
                    <XCircle size={14} className="mt-1 shrink-0 text-clay" /> {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-forest/20 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-forest text-leaf"><ShieldAlert size={18} /></span>
                <h2 className="m-0 text-lg font-extrabold">Active illegal mining or danger?</h2>
              </div>
              <p className="mb-0 mt-4 text-xs leading-6 text-ink/60">
                Do not approach the site, do not confront anyone, and do not enter pits or polluted water. Move to a safe public place and call the Environmental Protection Authority on <strong className="text-ink">0506 699 466</strong> or <strong className="text-ink">0506 694 760</strong>. Contact emergency services first if someone is in immediate danger.
              </p>
            </article>

            <article className="rounded-2xl bg-forest p-6 text-white sm:p-7">
              <div className="flex items-center gap-3">
                <LockKeyhole size={19} className="text-leaf" />
                <h2 className="m-0 text-lg font-extrabold">How your conversation is handled</h2>
              </div>
              <p className="mb-0 mt-4 text-xs leading-6 text-white/60">
                Messages are sent to this site’s server and used only to generate a reply — they are not written to the database. When an AI provider key is configured, the provider receives the conversation to produce the answer; without a key, Kinuka answers from the project’s own knowledge base in offline mode. Don’t include personal details either way.
              </p>
              <Link href="/privacy" className="mt-5 inline-flex items-center gap-2 text-[11px] font-extrabold text-leaf no-underline">Read the privacy page <ArrowRight size={13} /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Knowledge base <span className="h-px w-8 bg-forest" /></p>
            <h2 className="display-title mb-0 mt-5 text-3xl sm:text-4xl">What Kinuka knows</h2>
            <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">Every answer is drawn from these project topics. Anything outside them gets an honest “I don’t know”.</p>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-2.5">
            {KINUKA_KNOWLEDGE.map((entry) => (
              <span key={entry.id} className="rounded-full border border-black/10 bg-cream px-4 py-2.5 text-[11px] font-bold text-ink/60">
                {entry.title}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
