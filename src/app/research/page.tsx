import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CircleDollarSign,
  Database,
  FileSearch,
  Globe2,
  GraduationCap,
  Handshake,
  Landmark,
  Leaf,
  Microscope,
  Scale,
  ShieldCheck,
  Ship,
  Users,
  Waves,
} from "lucide-react";
import { ResearchInterestForm } from "@/components/research-interest-form";
import { RESEARCH_PACKAGES } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Research first",
  description: "Nine research packages and explicit decision gates before any proposed Ankobra Blue Corridor pilot.",
};

const GATES = [
  { icon: Waves, title: "River & environment", test: "Seasonal navigability, water and sediment baselines, sensitive habitats and the impact of any channel work are understood.", stop: "Stop or redesign if safety or ecological harm cannot be managed." },
  { icon: Users, title: "People & livelihoods", test: "Cargo owners, communities and workers see value; pay and conditions are credible; consent and grievance routes are real.", stop: "Do not proceed where coercion, exclusion or unacceptable labour risk is present." },
  { icon: Landmark, title: "Law & security", test: "Navigation, land, environmental, labour, cargo, insurance and security responsibilities are documented and approved.", stop: "No operation without lawful authority and a clear accountable operator." },
  { icon: Ship, title: "Vessel & rescue", test: "Design, load, stability, tracking, maintenance, crew competence, life jackets and emergency response pass independent review.", stop: "No passengers or cargo until the safety case is approved." },
  { icon: CircleDollarSign, title: "Economics & funding", test: "Demand, road alternatives, full lifecycle costs and backhaul are tested; operations and restoration are funded.", stop: "Redesign, seek another model or stop if losses require an unexplained permanent subsidy." },
  { icon: Scale, title: "Measurable public value", test: "Baselines and independent monitoring can show whether water, land, livelihoods and governance are improving.", stop: "No scale-up on stories alone; publish results and unresolved harms." },
];

 export default function ResearchPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-forest text-white">
        <div className="grid-pattern absolute inset-0" />
        <div className="container-shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div>
            <p className="eyebrow m-0 text-leaf"><Microscope size={14} /> Phase 0 is the project right now</p>
            <h1 className="display-title mb-0 mt-6 text-[clamp(3.3rem,6vw,5.5rem)] leading-[0.98]">Nine packages.<br />One honest decision.</h1>
            <p className="mb-0 mt-7 max-w-xl text-[15px] leading-8 text-white/60">Before a pilot, the corridor needs evidence on the river, the market, the law, the boats and the people. “Stop” is a valid research outcome.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#packages" className="btn-light">Explore the packages <ArrowRight size={16} /></a>
              <a href="#gates" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">See the stop rules</a>
            </div>
          </div>
          <div className="relative">
            <div className="relative h-[390px] overflow-hidden rounded-[90px_20px_20px_20px] sm:h-[450px]">
              <Image src="/images/ankobra-research-dialogue.jpg" alt="Illustrative community research dialogue around a river map" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <p className="m-0 text-lg font-extrabold">No fieldwork without consent. No data without a purpose.</p>
                <p className="mb-0 mt-2 text-xs leading-6 text-white/60">Concept image · Research protocols and partners are still to be confirmed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="container-shell grid gap-6 py-8 sm:grid-cols-3 sm:divide-x sm:divide-black/10">
          <div className="sm:pr-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Status</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Proposal and protocol design</p>
          </div>
          <div className="sm:px-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Funding</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Research grants sought · none claimed as secured</p>
          </div>
          <div className="sm:pl-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Conditional Year 2 pilot</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">2 docks · 2 boats · 6–12 months</p>
          </div>
        </div>
      </section>

      <section id="packages" className="scroll-mt-36 bg-cream py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Phase 0 research agenda</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What must be learned first.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-ink/55">Each package has a question and a usable output. The aim is not research for its own sake; it is a better decision.</p>
          </div>

          <div className="mt-11 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {RESEARCH_PACKAGES.map((item) => (
              <article key={item.number} className="flex flex-col rounded-xl border border-black/10 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="display-title text-3xl text-forest/25">{item.number}</span>
                  <FileSearch size={19} className="text-forest" />
                </div>
                <h3 className="mb-0 mt-5 text-lg font-extrabold tracking-[-0.02em]">{item.title}</h3>
                <p className="mb-0 mt-3 text-[13px] font-semibold leading-6 text-ink/70">{item.question}</p>
                <p className="mb-0 mt-3 flex-1 text-xs leading-6 text-ink/50">{item.work}</p>
                <p className="mb-0 mt-5 border-t border-black/8 pt-4 text-[10px] font-extrabold uppercase tracking-wider text-forest">Output · {item.output}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> A gated pathway <span className="h-px w-8 bg-clay" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Do not build first and ask later.</h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {[
              { number: "01", title: "Year 1 · Phase 0", text: "Complete the nine packages with local and technical partners. Start bridge work if funded; publish findings, gaps and costs." },
              { number: "02", title: "Decision gate", text: "Proceed, redesign, pause or stop. An independent review should challenge the team’s assumptions." },
              { number: "03", title: "Year 2 · Limited pilot", text: "If approved: 2 docks and 2 privately operated boats for 6–12 months with explicit safety, cargo, wage and restoration measures." },
              { number: "04", title: "Years 3–5 · Evaluate", text: "Publish results before any expansion. Build the wider support economy only where demand, payroll and environmental outcomes justify it." },
            ].map((step) => (
              <article key={step.number} className="rounded-xl bg-cream p-6">
                <span className="display-title text-4xl text-forest/20">{step.number}</span>
                <h3 className="mb-0 mt-5 text-base font-extrabold">{step.title}</h3>
                <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gates" className="scroll-mt-36 bg-[#102f34] py-20 text-white lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-leaf"><span className="h-px w-8 bg-leaf" /> Decision gates</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What would stop the pilot?</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-white/50">These are proposed safeguards for review, not claims that approvals or monitoring systems already exist.</p>
          </div>
          <div className="mt-11 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {GATES.map((gate) => {
              const Icon = gate.icon;
              return (
                <article key={gate.title} className="rounded-xl border border-white/12 bg-white/5 p-6">
                  <Icon size={21} className="text-leaf" />
                  <h3 className="mb-0 mt-5 text-lg font-extrabold">{gate.title}</h3>
                  <p className="mb-0 mt-3 text-xs leading-6 text-white/55">{gate.test}</p>
                  <p className="mb-0 mt-5 border-t border-white/10 pt-4 text-[11px] font-semibold leading-6 text-leaf">Stop rule · {gate.stop}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow m-0 text-forest"><Database size={14} /> Open by default, careful by design</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Publish learning, not people’s risk.</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/60">Research outputs should be reusable where lawful and safe. Openness does not mean exposing interviewees, sensitive habitats, security arrangements or information useful to illegal operators.</p>
            <div className="mt-7 space-y-4">
              {[
                [Globe2, "Share methods and aggregated findings", "Make assumptions, protocols and non-sensitive results available for scrutiny."],
                [ShieldCheck, "Protect people and places", "De-identify contributors and assess whether mapped information could create harm."],
                [Handshake, "Agree ownership early", "Community partners, universities and funders need clear rules for data, credit and consent."],
              ].map(([Icon, title, text]) => {
                const ItemIcon = Icon as typeof Globe2;
                return (
                  <div key={title as string} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-forest"><ItemIcon size={17} /></span>
                    <div>
                      <h3 className="m-0 text-sm font-extrabold">{title as string}</h3>
                      <p className="mb-0 mt-1 text-xs leading-6 text-ink/50">{text as string}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 rounded-xl border border-forest/15 bg-white p-5">
              <GraduationCap size={20} className="text-forest" />
              <h3 className="mb-0 mt-3 text-sm font-extrabold">Possible PhD and research packages</h3>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/50">Hydrology, water quality, restoration, cargo economics and livelihoods could support linked doctoral or masters research. Topics, supervision and funding are not yet confirmed.</p>
            </div>
          </div>
          <div id="join" className="scroll-mt-36">
            <ResearchInterestForm />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><Globe2 size={14} /> Partnership without dependence</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Research links first. Investment with conditions.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/60">Phase 0 could seek Ghanaian university and government research support alongside Japan–Ghana river-basin and Minamata-related learning, plus carefully scoped technical or investment conversations with partners from Japan and Korea. No partner, investor or grant is confirmed.</p>
              <p className="mb-0 mt-4 text-sm leading-8 text-ink/60">Private capital should follow the gates, not set them. Technology transfer, local ownership, open methods, labour standards and environmental liabilities need to be explicit before any deal.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Ghana-led research", text: "Ghanaian universities, agencies and communities set priorities and retain meaningful ownership of data and findings." },
                { title: "Japan learning exchange", text: "Explore river councils, long-term monitoring and Moyai-naoshi-style relationship repair without copying institutions out of context." },
                { title: "Technical cooperation", text: "Boat design, navigation, treatment, laboratories and processing need local maintenance capacity—not imported dependence." },
                { title: "Responsible private capital", text: "Prospective investors from Japan, Korea or elsewhere must accept cargo, labour, transparency and environmental stop rules." },
              ].map((item) => (
                <article key={item.title} className="rounded-xl border border-black/10 bg-cream p-6">
                  <h3 className="mb-0 text-sm font-extrabold">{item.title}</h3>
                  <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-8 rounded-xl bg-forest p-6 text-white sm:p-8">
            <p className="eyebrow m-0 text-leaf">Design feedback now built into Phase 0</p>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {[
                "Dry-season navigability, downstream water utilities and safe dredged-material handling are explicit research questions.",
                "Mercury baselines include sediment and, where justified, fish tissue—not turbidity alone.",
                "Trusted local interviewers, journalists and an independent NGO combine confidential interviews, paper forms and separate stakeholder dialogues.",
              ].map((text) => (
                <div key={text} className="flex gap-3">
                  <Check size={15} className="mt-1 shrink-0 text-leaf" />
                  <p className="m-0 text-xs leading-6 text-white/60">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-shell flex flex-col gap-5 rounded-2xl bg-leaf p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow m-0 text-forest"><span className="size-2 rounded-full bg-forest" /> No technical expertise needed</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">A local question can change the research.</h2>
          </div>
          <Link href="/voices" className="btn-primary shrink-0">Share a perspective <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
