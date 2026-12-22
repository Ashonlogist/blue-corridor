import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Check, LockKeyhole, ShieldAlert, Sparkles } from "lucide-react";
import { KinukaChat } from "@/components/kinuka-chat";
import { KINUKA_KNOWLEDGE } from "@/lib/kinuka";

export const metadata: Metadata = {
  title: "Kinuka · AI assistant",
  description:
    "Ask Kinuka, the project’s AI assistant, about the Ankobra route, research plan, jobs, costs and ways to participate.",
};

const CAN_DO = [
  "Describe the proposed route, vessels and dock facilities",
  "Walk through the nine studies and the pilot criteria",
  "Compare the jobs target with mining earnings and training needs",
  "Explain the planning estimates and point to published sources",
  "Find the forms for events, petitions and research enquiries",
];

const PARTICIPATE = [
  { href: "/research#join", label: "Register your research interest" },
  { href: "/voices", label: "Share a community perspective" },
  { href: "/events#share-event", label: "Submit an event or meeting report" },
  { href: "/petitions", label: "Read and sign the demonstration petition" },
];

export default function KinukaPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-forest text-white">
        <div className="grid-pattern absolute inset-0" />
        <div className="container-shell relative grid grid-cols-1 items-center gap-6 py-8 sm:gap-12 sm:py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-16">
          <div>
            <p className="eyebrow m-0 text-leaf"><Sparkles size={14} /> Project guide</p>
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">Meet Kinuka.</h1>
            <p className="mb-0 mt-6 max-w-xl text-[15px] leading-8 text-white/60">
              Kinuka is the project’s AI assistant. Her name and approach draw on <strong className="text-white">Galamsey Talk</strong> by project partner <strong className="text-white">Kinuka Jimbo</strong>, with her permission.
            </p>
            <a href="#chat" className="btn-light mt-5 lg:hidden!">Start a chat <ArrowRight size={16} /></a>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
            <Bot size={24} className="text-leaf" />
            <h2 className="mb-0 mt-4 text-lg font-extrabold">Start with a question</h2>
            <p className="mb-0 mt-3 text-xs leading-6 text-white/55">
              Ask where freight fees would go, how a worker could move from mining into restoration or which studies come before a pilot. Kinuka can point you to the relevant project page.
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

            <article className="rounded-2xl border border-forest/20 bg-white p-6 sm:p-7">
              <h2 className="m-0 text-lg font-extrabold">Take part on the site</h2>
              <ul className="mb-0 mt-4 list-none space-y-3 pl-0">
                {PARTICIPATE.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="inline-flex items-center gap-2 text-xs font-bold text-forest underline">{item.label} <ArrowRight size={13} /></Link>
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
                The site uses your messages to answer your question and does not save them to the project database. For live replies, recent messages are sent to an AI provider. If a live reply is unavailable, Kinuka uses the project’s own pages. Keep personal details out of chat.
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
            <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">Explore the topics in Kinuka’s project guide, from seasonal navigation to community oversight.</p>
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
