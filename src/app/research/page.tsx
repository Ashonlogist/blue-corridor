import type { Metadata } from "next";
import { ConceptFigure } from "@/components/concept-figure";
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
  title: "Research plan",
  description: "Explore the nine Phase 0 studies, the criteria for a river freight pilot and ways to contribute local or technical knowledge.",
};

const GATES = [
  { icon: Waves, title: "River & environment", test: "Map safe depths by season, measure water and sediment quality, and assess how channel work would affect sensitive habitats.", stop: "Stop or redesign if safety or ecological harm cannot be managed." },
  { icon: Users, title: "People & livelihoods", test: "Document cargo demand, worker pay and conditions. Agree on consent and complaints procedures with participating communities.", stop: "Do not proceed where coercion, exclusion or unacceptable labour risk is present." },
  { icon: Landmark, title: "Law & security", test: "Obtain the required permits and assign responsibility for land, navigation, labour, insurance, cargo and security.", stop: "No operation without lawful authority and a clear accountable operator." },
  { icon: Ship, title: "Vessel & rescue", test: "Submit the vessel design, load tests, crew qualifications, life jackets, maintenance and rescue plans to independent review.", stop: "No passengers or cargo until the safety case is approved." },
  { icon: CircleDollarSign, title: "Economics & funding", test: "Compare road and river costs in both directions and identify funding for operations, maintenance and restoration.", stop: "Redesign or stop if ongoing costs have no agreed funding source." },
  { icon: Scale, title: "Measurable public value", test: "Set baselines and arrange independent monitoring of water, land, livelihoods and governance.", stop: "Pause expansion if independent monitoring cannot show the benefits or account for harms." },
];

export default function ResearchPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-forest text-white">
        <div className="grid-pattern absolute inset-0" />
        <div className="container-shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div>
            <p className="eyebrow m-0 text-leaf"><Microscope size={14} /> Phase 0 · Research plan</p>
            <h1 className="display-title mb-0 mt-6 text-[clamp(3.3rem,6vw,5.5rem)] leading-[0.98]">What the pilot needs from research.</h1>
            <p className="mb-0 mt-7 max-w-xl text-[15px] leading-8 text-white/60">The first year of the plan covers nine studies. Together they address a practical decision: where, in which season and on what terms could a crew carry cargo safely on the Ankobra?</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#packages" className="btn-light">Explore the packages <ArrowRight size={16} /></a>
              <a href="#gates" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">View the pilot criteria</a>
            </div>
          </div>
          <ConceptFigure
            src="/images/ankobra-research-dialogue.jpg"
            alt="Three people study a river map at a veranda table with a notebook and tablet"
            subject="Community research"
            title="Start with the river map."
            caption="Residents and boat crews can identify seasonal crossings and changes along the banks that a depth survey should cover."
            priority
          />
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="container-shell grid gap-6 py-8 sm:grid-cols-3 sm:divide-x sm:divide-black/10">
          <div className="sm:pr-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Status</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Research planning</p>
          </div>
          <div className="sm:px-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Funding</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Grant funding needed for Phase 0</p>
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
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Nine studies for the Ankobra.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-ink/55">Each study pairs a field question with an output the pilot review can use, from a seasonal route map to a vessel safety case.</p>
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
            <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Project timeline <span className="h-px w-8 bg-clay" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">From research to a pilot decision.</h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {[
              { number: "01", title: "Year 1 · Phase 0", text: "Agree on methods with local and technical partners. Publish findings and costs, and offer paid bridge work when funding is in place." },
              { number: "02", title: "Decision gate", text: "Use an independent review to choose whether to proceed, redesign, pause or stop." },
              { number: "03", title: "Year 2 · Limited pilot", text: "If approved: 2 docks and 2 privately operated boats for 6–12 months with explicit safety, cargo, wage and restoration measures." },
              { number: "04", title: "Years 3–5 · Evaluate", text: "Publish results before any expansion. Size any additional services around freight demand, payroll and environmental results." },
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
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">How the pilot decision would be made.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-white/50">Each criterion sets out what reviewers would examine and when to stop or redesign the pilot.</p>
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
            <p className="eyebrow m-0 text-forest"><Database size={14} /> Research data</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Share findings and protect participants.</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/60">Publish methods and results in a form others can use safely and lawfully. Keep interviewees’ identities, sensitive habitat locations and security arrangements private.</p>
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
              <h3 className="mb-0 mt-3 text-sm font-extrabold">Graduate research topics</h3>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/50">Prospective doctoral and master’s researchers can propose a topic in hydrology, restoration, cargo economics or livelihoods and identify the supervision and funding it would need.</p>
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
              <p className="eyebrow m-0 text-clay"><Globe2 size={14} /> Research partnerships</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Ghanaian priorities for research and investment.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/60">The partnership plan starts with Ghanaian communities, universities and public agencies. It identifies river-basin management and lessons from Minamata as topics for exchange with Japan, alongside technical and investment discussions with prospective partners in Japan and Korea.</p>
              <p className="mb-0 mt-4 text-sm leading-8 text-ink/60">Proposed investment terms cover local ownership, skills transfer, open methods, labour standards and responsibility for environmental harm.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Ghana-led research", text: "Agree on priorities and data ownership with Ghanaian communities, universities and agencies." },
                { title: "Japan learning exchange", text: "Study river councils, long-term monitoring and Moyai-naoshi, Minamata’s approach to rebuilding community relationships." },
                { title: "Technical cooperation", text: "Include training, spare parts and local maintenance in plans for vessels, navigation equipment and laboratories." },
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
            <p className="eyebrow m-0 text-leaf">Priorities from the design review</p>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {[
                "Map dry-season depths, downstream water intakes and safe options for handling dredged material.",
                "Measure mercury in sediment and, where appropriate, fish tissue alongside water turbidity.",
                "Design confidential interviews, paper forms and separate group discussions with trusted local interviewers, journalists and an independent NGO.",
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
            <p className="eyebrow m-0 text-forest"><span className="size-2 rounded-full bg-forest" /> Local knowledge</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">A local question can change the research.</h2>
          </div>
          <Link href="/voices" className="btn-primary shrink-0">Share a perspective <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
