import Image from "next/image";
import Link from "next/link";
import { ConceptFigure } from "@/components/concept-figure";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CircleDollarSign,
  FileSearch,
  FlaskConical,
  GraduationCap,
  Landmark,
  LifeBuoy,
  PackageCheck,
  PenLine,
  Route,
  Scale,
  ShieldCheck,
  Sprout,
  Waves,
} from "lucide-react";
import { MODEL_ALLOCATIONS, TIMELINE } from "@/lib/project-data";

const FLOW = [
  { icon: PackageCheck, title: "Useful cargo", text: "Match cocoa and food shipments to safe river reaches and the volumes that growers and traders need to move." },
  { icon: Route, title: "Tracked corridor", text: "Pair a cargo manifest with the GPS track for each trip between shared docks." },
  { icon: CircleDollarSign, title: "River revenue", text: "Set aside part of freight revenue for channel maintenance, land reclamation and a community fund." },
  { icon: Sprout, title: "Recovery & work", text: "Link private hiring to paid training, written terms and local employment standards." },
];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full border border-forest/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 size-[340px] rounded-full border border-forest/10" />
        <div className="container-shell grid grid-cols-1 items-center gap-8 py-9 sm:gap-12 sm:py-14 md:py-20 lg:grid-cols-[1.03fr_.97fr] lg:gap-16 lg:py-24">
          <div className="relative z-10">
            <p className="eyebrow m-0 text-forest"><span className="size-2 shrink-0 rounded-full bg-clay" /> Phase 0 · Research planning</p>
            <h1 className="display-title mb-0 mt-5 max-w-[700px] sm:mt-7 text-[clamp(2.75rem,11vw,3.5rem)] leading-[0.98] text-ink sm:text-[clamp(3.5rem,6.4vw,6.1rem)] sm:leading-[0.94]">
              Keep the river alive. <span className="text-forest">Make the corridor work.</span>
            </h1>
            <p className="mb-0 mt-5 max-w-[610px] text-base leading-7 text-ink/70 sm:mt-7 sm:leading-8">
              The Blue Corridor plan connects cocoa and food transport with riverbank restoration and local jobs along Ghana’s Ankobra River. The first phase focuses on the route, the cargo and the people who depend on the river.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-bold text-forest">
              <span className="rounded-full border border-forest/20 px-3 py-1.5">Cargo vessel design</span>
              <span className="rounded-full border border-forest/20 px-3 py-1.5">Climate-responsive docks</span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/model" className="btn-primary">Explore the corridor <ArrowRight size={17} /></Link>
              <Link href="/voices" className="btn-secondary">Share your perspective <ArrowUpRight size={16} /></Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-semibold text-ink/50">
              <span className="inline-flex items-center gap-2"><FileSearch size={14} className="text-forest" /> Nine research packages</span>
              <span className="inline-flex items-center gap-2"><Scale size={14} className="text-forest" /> Cost estimates</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck size={14} className="text-forest" /> Pilot criteria</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
            <div className="absolute -right-5 -top-5 size-28 rounded-full bg-leaf sm:size-36" />
            <ConceptFigure
              src="/images/ankobra-cargo-concept.jpg"
              alt="Teal-and-silver river freighter with a two-level deckhouse above a forward cargo deck"
              subject="Cargo vessel design"
              title="A raised bridge above an open cargo deck."
              caption="An exterior stair gives the crew access to the wheelhouse while leaving the forward deck clear for freight."
              sizes="(min-width: 600px) 560px, 100vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-forest text-white">
        <div className="container-shell grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          <article className="py-8 md:pr-8 lg:py-10">
            <p className="display-title m-0 text-5xl text-leaf">114–1,000+</p>
            <p className="mb-0 mt-3 text-sm leading-6 text-white/65">Turbidity in NTU, a measure of how cloudy the water is. A 2026 study recorded this range at sampled sites in the Ankobra basin.</p>
            <Link href="/evidence" className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45 no-underline hover:text-leaf">Read the study <ArrowUpRight size={11} /></Link>
          </article>
          <article className="py-8 md:px-8 lg:py-10">
            <p className="display-title m-0 text-5xl text-leaf">At least 16%</p>
            <p className="mb-0 mt-3 text-sm leading-6 text-white/65">COCOBOD’s projected fall in 2026/27 cocoa output. Weather, disease and illegal mining are among the pressures it cites.</p>
            <Link href="/evidence" className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45 no-underline hover:text-leaf">See the context <ArrowUpRight size={11} /></Link>
          </article>
          <article className="py-8 md:pl-8 lg:py-10">
            <p className="display-title m-0 text-5xl text-leaf">About 52%</p>
            <p className="mb-0 mt-3 text-sm leading-6 text-white/65">Share of Ghana’s 2025 gold output from artisanal and small-scale mining, including both licensed and unlicensed activity.</p>
            <Link href="/evidence" className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45 no-underline hover:text-leaf">Why livelihoods matter <ArrowUpRight size={11} /></Link>
          </article>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> How the corridor works</p>
              <h2 className="display-title mb-0 mt-5 text-4xl leading-[1.06] sm:text-5xl">From the cocoa farm to the river dock.</h2>
            </div>
            <div>
              <p className="m-0 text-[17px] leading-9 text-ink/70">In the corridor model, growers pool their cargo at shared docks. Licensed private operators carry the goods and pay their crews. A published share of freight revenue goes back into the river and its banks.</p>
              <Link href="/model" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-forest no-underline hover:gap-3">See how the system fits together <ArrowRight size={16} /></Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {FLOW.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="relative rounded-xl border border-black/10 bg-cream p-6">
                  <span className="absolute right-5 top-5 font-mono text-[10px] text-ink/25">0{index + 1}</span>
                  <span className="grid size-11 place-items-center rounded-full bg-white text-forest"><Icon size={20} /></span>
                  <h3 className="mb-0 mt-6 text-lg font-extrabold">{item.title}</h3>
                  <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-end lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Delivery plan</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Transition first. Boats second.</h2>
            </div>
            <p className="m-0 max-w-xl text-sm leading-8 text-ink/60">Year 1 pairs route and cargo studies with interviews about earnings, skills and training. Those findings shape the pilot and the jobs that private operators would need to fill.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TIMELINE.map((step, index) => (
              <article key={step.period} className="relative rounded-xl border border-black/10 bg-white p-6">
                <span className="display-title text-4xl text-forest/15">0{index + 1}</span>
                <p className="mb-0 mt-5 text-[10px] font-extrabold uppercase tracking-wider text-clay">{step.period}</p>
                <h3 className="mb-0 mt-3 text-lg font-extrabold">{step.title}</h3>
                <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{step.text}</p>
              </article>
            ))}
          </div>
          <Link href="/transition" className="btn-primary mt-8">Open the worker transition plan <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <ConceptFigure
            src="/images/community-restoration.jpg"
            alt="One worker settles a seedling into riverbank soil while another prepares the next plant"
            subject="Riverbank restoration"
            caption="The restoration plan pairs planting with follow-up surveys to track seedling survival and the condition of the bank."
          />

          <div>
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Proposed revenue split</p>
            <h2 className="display-title mb-0 mt-5 text-4xl leading-[1.05] sm:text-5xl">Make the river’s share visible.</h2>
            <p className="mb-0 mt-6 max-w-lg text-sm leading-8 text-ink/60">The proposed split sets aside <strong className="text-ink">15% of operating revenue</strong> for three purposes. Communities and regulators would review the shares before adoption.</p>
            <div className="mt-8 space-y-6">
              {MODEL_ALLOCATIONS.map((item) => (
                <div key={item.label}>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="m-0 text-sm font-extrabold">{item.label}</p>
                      <p className="mb-0 mt-1 max-w-md text-[11px] leading-5 text-ink/45">{item.note}</p>
                    </div>
                    <p className="display-title m-0 text-3xl text-forest">{item.value}%</p>
                  </div>
                  <div className="data-bar mt-3"><span style={{ width: `${(item.value / 6) * 100}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="note-strip mt-8">The operating budget also covers crew pay, maintenance and safety. The financial model shows how these costs affect the freight tariff.</div>
            <Link href="/economics" className="btn-secondary mt-7">Explore costs and tariffs <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#102f34] py-20 text-white lg:py-28">
        <div className="grid-pattern pointer-events-none absolute inset-0" />
        <div className="container-shell relative">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-leaf"><span className="h-px w-8 bg-leaf" /> Phase 0 research</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Nine questions before two boats.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-white/50">The pilot design calls for two docks and two boats over 6–12 months. The Phase 0 review guides the launch decision.</p>
          </div>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Waves, title: "Seasonal navigation", text: "Hydrology, navigability and environmental constraints." },
              { icon: Boxes, title: "Freight demand", text: "Demand, reliability, insurance and total logistics cost." },
              { icon: Landmark, title: "Local oversight", text: "Permits, security, accountability and community consent." },
              { icon: LifeBuoy, title: "Vessel safety", text: "Boat design, crew competence, rescue and maintenance." },
              { icon: GraduationCap, title: "Worker transition", text: "Year 1 bridge work, earnings evidence, private hiring and measurable retention." },
              { icon: FlaskConical, title: "River health", text: "Baselines for water, habitat, livelihoods and restoration." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-xl border border-white/12 bg-white/5 p-6">
                  <Icon size={21} className="text-leaf" />
                  <h3 className="mb-0 mt-5 text-base font-extrabold">{item.title}</h3>
                  <p className="mb-0 mt-2 text-xs leading-6 text-white/50">{item.text}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/research" className="btn-light">Explore all nine packages <ArrowRight size={16} /></Link>
            <Link href="/research#join" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">Offer expertise or local knowledge <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-shell">
          <div className="text-center">
            <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Join the public process <span className="h-px w-8 bg-clay" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Take part in the planning.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="overflow-hidden rounded-2xl border border-black/10 bg-cream">
              <div className="relative aspect-[16/9]">
                <Image src="/images/modern-river-event.jpg" alt="Participants gather around a river model in a tall, timber-screened hall" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-[50%_65%]" />
              </div>
              <div className="p-7">
                <p className="eyebrow m-0 text-forest">Community workshops</p>
                <h3 className="mb-0 mt-3 text-2xl font-extrabold">Join the discussion.</h3>
                <p className="mb-0 mt-3 text-sm leading-7 text-ink/55">Explore workshop topics, browse the community calendar or submit a report from a local meeting.</p>
                <Link href="/events" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-forest no-underline">Open events <ArrowRight size={15} /></Link>
              </div>
            </article>
            <article className="overflow-hidden rounded-2xl bg-forest text-white">
              <div className="grid h-56 place-items-center bg-[#164a50]">
                <div className="w-[75%] rounded-xl border border-white/15 bg-white/8 p-6 text-center">
                  <PenLine size={30} className="mx-auto text-leaf" />
                  <p className="display-title mb-0 mt-4 text-3xl">Research before pilot</p>
                  <p className="mb-0 mt-2 text-[10px] font-bold uppercase tracking-wider text-white/45">Demonstration petition</p>
                </div>
              </div>
              <div className="p-7">
                <h3 className="mb-0 text-2xl font-extrabold">Put your name behind the safeguards.</h3>
                <p className="mb-0 mt-3 text-sm leading-7 text-white/55">Read the statement on independent research, paid transition work and community oversight. You choose whether your name appears on the list.</p>
                <Link href="/petitions" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-leaf no-underline">Read & sign <ArrowRight size={15} /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-leaf py-16">
        <div className="container-shell flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow m-0 text-forest"><span className="size-2 rounded-full bg-forest" /> Community voices</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">What matters to your community?</h2>
            <p className="mb-0 mt-3 max-w-2xl text-sm leading-7 text-forest/65">Tell us about the river, your work or the cost of moving goods. Moderators review each contribution before publication.</p>
          </div>
          <Link href="/voices" className="btn-primary shrink-0">Add your voice <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
