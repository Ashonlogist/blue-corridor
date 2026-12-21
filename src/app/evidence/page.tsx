import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenCheck, ExternalLink, FileQuestion, Info, SearchCheck } from "lucide-react";
import { EVIDENCE_SOURCES } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Evidence & limits",
  description: "Sources behind the Ankobra Blue Corridor proposal, with clear distinctions between evidence, assumptions and unanswered questions.",
};

const HYPOTHESES = [
  { claim: "A 40 km route could attract enough paid cargo", status: "To test", detail: "No route survey, customer commitment or operating quote is yet in place." },
  { claim: "2 docks and 2 boats are the right pilot", status: "Design assumption", detail: "Pilot size follows the working concept; engineering, demand and cost may change it." },
  { claim: "6% clearing, 5% reclamation and 4% community fund", status: "Proposed rule", detail: "No revenue has been collected and no community has approved this allocation." },
  { claim: "Docks can share Navy or guard facilities", status: "Needs agreement", detail: "No partnership, site access or security arrangement is claimed." },
  { claim: "Mercury-free processing can support the model", status: "Separate trial", detail: "Technical recovery, exposure, tailings, cost and regulation all require independent assessment." },
  { claim: "The corridor can reduce galamsey", status: "Unproven outcome", detail: "A plausible livelihood and funding contribution is not proof of impact. Baselines and evaluation are required." },
  { claim: "Some entry-level miners earn roughly GHS 250–500 a day", status: "To verify", detail: "A rough project estimate used to frame the wage study, not a measured average. Seasonality, deductions and differences between roles may be substantial." },
  { claim: "The ecosystem can support 100–200+ jobs by Year 5", status: "Planning target", detail: "The revised target spans private boats, facilities, maintenance, processing and restoration. Role counts, payroll and demand are not yet modelled." },
  { claim: "COCOBOD could pay a retention incentive", status: "Needs agreement", detail: "No rate, budget, legal basis or institutional commitment exists. It must be excluded from committed revenue until agreed in writing." },
  { claim: "Up to about three cocoa processing points could add buyers and jobs", status: "Feasibility question", detail: "Existing capacity, supply, infrastructure, environmental impacts and buyers must be assessed. One facility—or none—may be the better result." },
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
            <p className="eyebrow m-0 text-forest"><SearchCheck size={14} /> Evidence & limits</p>
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">Strong claims need strong evidence.</h1>
            <p className="mb-0 mt-6 max-w-2xl text-[15px] leading-8 text-ink/60">The case for action is not the same as proof that this solution works. These sources explain why the proposal deserves research; the open questions explain what must not be overstated.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-black/10 bg-white p-5">
              <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-forest">Evidence</p>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/55">A source with a defined scope, used only for the claim it can support.</p>
            </div>
            <div className="rounded-xl border border-black/10 bg-white p-5">
              <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Assumption</p>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/55">A working input that must be replaced or confirmed by research.</p>
            </div>
            <div className="rounded-xl border border-black/10 bg-white p-5">
              <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-moss">Outcome</p>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/55">A change the project hopes to create, but cannot claim before measurement.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> What the sources support</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Read the finding—and its boundary.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/45">External sources were checked in December 2026. Follow each link to read the original context and any later corrections.</p>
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
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Claim register <span className="h-px w-8 bg-forest" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What is still an assumption?</h2>
            <p className="mb-0 mt-5 text-sm leading-7 text-ink/55">This register turns the pitch into a research agenda. None of these items should be presented as accomplished fact.</p>
          </div>
          <div className="mt-11 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {HYPOTHESES.map((item) => (
              <article key={item.claim} className="rounded-xl border border-black/10 bg-white p-6">
                <span className="rounded-full bg-gold/15 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-[#765619]">{item.status}</span>
                <h3 className="mb-0 mt-5 text-base font-extrabold leading-snug">{item.claim}</h3>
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
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Design feedback, not factual proof</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What changed after review.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/45">Course feedback shaped the next design iteration. These are attributed suggestions, not independent evidence that the revised proposal will work.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                source: "Instructor feedback",
                change: "Legitimate employment and immediate measures",
                text: "The revision now starts with entry-level mining workers, Year 1 bridge work and a measurable retention pathway rather than claiming a small future crew will solve the problem.",
                href: "/transition",
              },
              {
                source: "Nigel Niere Ayine-Maah · course forum",
                change: "Water, ecology and co-management",
                text: "Dry-season navigation, downstream utilities, dredged-material handling, sediment and fish-tissue mercury, CREMA-informed governance, public fee boards and community water-quality stewards are now explicit design inputs.",
                href: "/research",
              },
              {
                source: "Kinuka, Benjamin, Carol and Kelvin · course forum",
                change: "Trust, wages, education and enforcement",
                text: "The plan now separates security from community decisions, uses safe non-digital dialogue, compares pay with real alternatives and treats enforcement, education and other livelihoods as parallel workstreams.",
                href: "/model",
              },
            ].map((item) => (
              <article key={item.source} className="flex flex-col rounded-xl border border-black/10 bg-cream p-6">
                <p className="m-0 text-[9px] font-extrabold uppercase leading-5 tracking-wider text-forest">{item.source}</p>
                <h3 className="mb-0 mt-4 text-lg font-extrabold leading-snug">{item.change}</h3>
                <p className="mb-0 mt-3 flex-1 text-xs leading-6 text-ink/55">{item.text}</p>
                <Link href={item.href} className="mt-5 inline-flex items-center gap-2 text-[11px] font-extrabold text-forest no-underline">See the revision <ArrowRight size={13} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow m-0 text-clay"><FileQuestion size={14} /> Questions still open</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">The proposal should answer to the basin.</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">These are not footnotes. Any one of them could change the route, the business model or the decision to proceed.</p>
            <Link href="/voices" className="btn-primary mt-7">Add a harder question <ArrowRight size={16} /></Link>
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
              <h2 className="m-0 text-xl font-extrabold">The evidence case is for research—not automatic construction.</h2>
              <p className="mb-0 mt-2 max-w-2xl text-xs leading-6 text-white/55">That distinction protects communities, public money and the credibility of the idea.</p>
            </div>
          </div>
          <Link href="/research" className="btn-light shrink-0">See the research plan <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
