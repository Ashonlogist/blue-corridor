import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenCheck, ExternalLink, FileQuestion, SearchCheck } from "lucide-react";
import { EVIDENCE_SOURCES } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Evidence & sources",
  description: "Read the studies and reporting on Ankobra water quality, cocoa, mining and inland transport, and see how they inform the research plan.",
};

const PLANNING_INPUTS = [
  { title: "40 km one-way cargo route", label: "Model input", detail: "Compare seasonal depths, loading points and cargo volumes with road quotes for the same trip." },
  { title: "Two docks and two boats", label: "Pilot design", detail: "Size the berths and vessels around seasonal access, safe loads and the cargo available in each direction." },
  { title: "6% for clearing, 5% for reclamation, 4% for communities", label: "Proposed revenue split", detail: "Agree the fee base with regulators and communities. Publish collections and spending by purpose." },
  { title: "Shared dock and security facilities", label: "Site planning", detail: "Review land access, legal mandates and site agreements before sharing space with Navy or guard facilities." },
  { title: "Mercury-free gold processing", label: "Separate trial", detail: "Assess recovery, worker exposure, tailings, cost and permitting independently of the freight pilot." },
  { title: "Alternatives to illegal mining", label: "Outcome to measure", detail: "Compare paid days, earnings and retention with workers’ starting position. Track changes in water quality and riverbank condition alongside livelihoods." },
  { title: "GHS 250–500 per paid day", label: "Earnings estimate", detail: "Use this range for some entry-level mining roles to design the wage study. Ask workers about seasonal changes, deductions and pay by task." },
  { title: "100–200+ roles by Year 5", label: "Employment target", detail: "Build a staffing and payroll plan for private boats, maintenance teams, processing facilities and restoration crews." },
  { title: "A COCOBOD retention incentive", label: "Financing option", detail: "Determine the legal basis, rate, duration and eligibility. Include the payment in revenue only after a written agreement." },
  { title: "Up to three cocoa processing points", label: "Site assessment", detail: "Compare existing capacity with new sites, including a single facility. Assess supply, buyers, water and energy before selecting an option." },
];

const OPEN_QUESTIONS = [
  "Which reaches are navigable in each season, and where would dredging cause more harm than benefit?",
  "What would cocoa cooperatives, food traders and other lawful cargo owners pay for reliability, handling and insurance?",
  "What cargo exists in each direction, and who absorbs the cost of empty return trips?",
  "What do miners, boat crews, dock workers and guards actually earn and consider acceptable work?",
  "Which authorities must approve navigation, docks, security co-location, cargo rules and environmental work?",
  "Who owns the boats and data, who carries liability, and who can stop an unsafe departure?",
  "Can restoration outcomes be measured after the first planting season and beyond?",
  "What would make a community reject the corridor—and how would that decision be respected?",
];

export default function EvidencePage() {
  return (
    <main>
      <section className="bg-cream">
        <div className="container-shell py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow m-0 text-forest"><SearchCheck size={14} /> Evidence & sources</p>
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">What we know about the basin.</h1>
            <p className="mb-0 mt-6 max-w-2xl text-[15px] leading-8 text-ink/60">Start with the water-quality study, cocoa figures and Ghanaian freight and safety records. Then follow the planning inputs that researchers would examine on the Ankobra.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-black/10 bg-white p-5">
              <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-forest">Evidence</p>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/55">Published measurements, reporting and operating records, linked below.</p>
            </div>
            <div className="rounded-xl border border-black/10 bg-white p-5">
              <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Planning input</p>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/55">A route length, cargo volume or cost used to compare design options.</p>
            </div>
            <div className="rounded-xl border border-black/10 bg-white p-5">
              <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-moss">Outcome measure</p>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/55">A change to track against a baseline, such as earnings or riverbank recovery.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Source library</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Studies, figures and operating records.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/45">Sources reviewed in December 2026. Open a source for its methods, dates and full findings.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {EVIDENCE_SOURCES.map((source) => (
              <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="group flex flex-col rounded-xl border border-black/10 bg-cream p-6 text-ink no-underline transition-colors hover:border-forest/40">
                <div className="flex items-start justify-between gap-4">
                  <p className="m-0 text-[9px] font-extrabold uppercase leading-5 tracking-wider text-forest">{source.publisher}</p>
                  <ExternalLink size={15} className="shrink-0 text-ink/30 group-hover:text-forest" />
                </div>
                <h3 className="mb-0 mt-4 text-lg font-extrabold leading-snug tracking-[-0.02em]">{source.title}</h3>
                <p className="mb-0 mt-4 flex-1 text-xs leading-6 text-ink/55">{source.finding}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-forest">Open original source <ArrowUpRight size={12} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Planning inputs <span className="h-px w-8 bg-forest" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Decisions for Phase 0.</h2>
            <p className="mb-0 mt-5 text-sm leading-7 text-ink/55">Each input below has a job in the research plan: to guide a survey, compare costs or set a measure for the pilot.</p>
          </div>
          <div className="mt-11 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {PLANNING_INPUTS.map((item) => (
              <article key={item.title} className="rounded-xl border border-black/10 bg-white p-6">
                <span className="rounded-full bg-gold/15 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-[#765619]">{item.label}</span>
                <h3 className="mb-0 mt-5 text-base font-extrabold leading-snug">{item.title}</h3>
                <p className="mb-0 mt-3 text-xs leading-6 text-ink/50">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Design review</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What changed after review.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/45">Course discussions helped shape the worker transition plan, the environmental studies and the proposed roles for community representatives.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                source: "Instructor feedback",
                change: "Paid work before a pilot",
                text: "The employment plan introduces paid bridge work in Year 1 and tracks earnings and retention at six and twelve months.",
                href: "/transition",
              },
              {
                source: "Nigel Niere Ayine-Maah · course forum",
                change: "Water, ecology and co-management",
                text: "The plan includes dry-season depth surveys, downstream water users and mercury sampling in sediment and fish. Public fee boards and local water stewards give communities a role in oversight.",
                href: "/research",
              },
              {
                source: "Kinuka, Benjamin, Carol and Kelvin · course forum",
                change: "Trust, wages, education and enforcement",
                text: "The plan separates security from community decisions, offers paper and interview options for feedback, and compares pay with workers’ other ways of earning a living.",
                href: "/model",
              },
            ].map((item) => (
              <article key={item.source} className="flex flex-col rounded-xl border border-black/10 bg-cream p-6">
                <p className="m-0 text-[9px] font-extrabold uppercase leading-5 tracking-wider text-forest">{item.source}</p>
                <h3 className="mb-0 mt-4 text-lg font-extrabold leading-snug">{item.change}</h3>
                <p className="mb-0 mt-3 flex-1 text-xs leading-6 text-ink/55">{item.text}</p>
                <Link href={item.href} className="mt-5 inline-flex items-center gap-2 text-[11px] font-extrabold text-forest no-underline">Explore this part of the plan <ArrowRight size={13} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow m-0 text-clay"><FileQuestion size={14} /> Field questions</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What should the research team ask?</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">Boat crews, growers, workers and river communities can help set the priorities for surveys and interviews.</p>
            <Link href="/voices" className="btn-primary mt-7">Suggest a question <ArrowRight size={16} /></Link>
          </div>
          <div className="divide-y divide-black/10 border-y border-black/10">
            {OPEN_QUESTIONS.map((question, index) => (
              <div key={question} className="flex gap-5 py-5">
                <span className="font-mono text-[11px] text-forest/40">{String(index + 1).padStart(2, "0")}</span>
                <p className="m-0 text-sm font-semibold leading-7 text-ink/70">{question}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest py-16 text-white">
        <div className="container-shell flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <BookOpenCheck size={25} className="shrink-0 text-leaf" />
            <div>
              <h2 className="m-0 text-xl font-extrabold">Explore the nine Phase 0 studies.</h2>
              <p className="mb-0 mt-2 max-w-2xl text-xs leading-6 text-white/55">See the methods, expected outputs and criteria for a pilot decision.</p>
            </div>
          </div>
          <Link href="/research" className="btn-light shrink-0">See the research plan <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
