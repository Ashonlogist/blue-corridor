import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  BriefcaseBusiness,
  Check,
  CircleDollarSign,
  Factory,
  FileSearch,
  FlaskConical,
  GraduationCap,
  Landmark,
  Leaf,
  LifeBuoy,
  Map,
  PackageCheck,
  PenLine,
  Route,
  Scale,
  ShieldCheck,
  Ship,
  Sprout,
  Users,
  Waves,
  X,
} from "lucide-react";
import { MODEL_ALLOCATIONS, TIMELINE } from "@/lib/project-data";

const FLOW = [
  { icon: PackageCheck, title: "Useful cargo", text: "Cocoa and food move only where real demand and safe navigation are proven." },
  { icon: Route, title: "Tracked corridor", text: "Licensed boats, factory-fitted GPS and shared dock infrastructure create an auditable operation." },
  { icon: CircleDollarSign, title: "River revenue", text: "A published share of operating revenue is assigned to clearing, reclamation and a community fund." },
  { icon: Sprout, title: "Recovery & work", text: "Private operators hire and pay their teams under labour and local-hiring standards; the corridor regulates and checks outcomes." },
];

const NOT_CLAIMS = [
  "Not a claim that the Ankobra is currently navigable",
  "Not a substitute for licensing, education or law enforcement",
  "Not a promise of jobs, wages, grants or investment returns",
  "Not permission to transport mining equipment or hazardous cargo",
];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full border border-forest/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 size-[340px] rounded-full border border-forest/10" />
        <div className="container-shell grid grid-cols-1 items-center gap-8 py-9 sm:gap-12 sm:py-14 md:py-20 lg:grid-cols-[1.03fr_.97fr] lg:gap-16 lg:py-24">
          <div className="relative z-10">
            <p className="eyebrow m-0 text-forest"><span className="size-2 shrink-0 rounded-full bg-clay" /> <span className="sm:hidden">Ankobra basin · Research proposal</span><span className="hidden sm:inline">A research-stage proposal for the Ankobra basin</span></p>
            <h1 className="display-title mb-0 mt-5 max-w-[700px] sm:mt-7 text-[clamp(2.75rem,11vw,3.5rem)] leading-[0.98] text-ink sm:text-[clamp(3.5rem,6.4vw,6.1rem)] sm:leading-[0.94]">
              Keep the river alive. <span className="text-forest">Make the corridor work.</span>
            </h1>
            <p className="mb-0 mt-5 max-w-[610px] text-base leading-7 text-ink/70 sm:mt-7 sm:leading-8">
              <span className="sm:hidden">Could carrying cocoa and food on the Ankobra help pay for river restoration and decent work? Year 1 tests the idea. A pilot only follows if the evidence supports it.</span>
              <span className="hidden sm:inline">The Ankobra Blue Corridor is a proposal to test a licensed, GPS-tracked cargo route for cocoa and food, regulated by the corridor but operated and staffed by private businesses. Year 1 starts with research and worker transition; a conditional pilot follows in Year 2.</span>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-bold text-forest">
              <span className="rounded-full border border-forest/20 px-3 py-1.5">Modern vessel concepts</span>
              <span className="rounded-full border border-forest/20 px-3 py-1.5">Climate-responsive docks</span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/model" className="btn-primary">Explore the proposal <ArrowRight size={17} /></Link>
              <Link href="/voices" className="btn-secondary">Question the idea <ArrowUpRight size={16} /></Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-semibold text-ink/50">
              <span className="inline-flex items-center gap-2"><FileSearch size={14} className="text-forest" /> Nine research packages</span>
              <span className="inline-flex items-center gap-2"><Scale size={14} className="text-forest" /> Open assumptions</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck size={14} className="text-forest" /> Scale or stop gates</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
            <div className="absolute -right-5 -top-5 size-28 rounded-full bg-leaf sm:size-36" />
            <div className="relative h-[clamp(20rem,100vw,28rem)] overflow-hidden rounded-[20px_60px_20px_20px] bg-forest sm:h-[550px] sm:rounded-[20px_100px_20px_20px]">
              <Image
                src="/images/ankobra-cargo-concept.jpg"
                alt="Concept visualisation of a modern aluminium-hybrid cargo vessel on a tropical river"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082b30]/85 via-transparent to-black/10" />
              <div className="absolute left-6 top-6 rounded-full border border-white/25 bg-black/20 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                Illustrative concept · Not an operating service
              </div>
              <div className="absolute inset-x-6 bottom-6 text-white sm:inset-x-8 sm:bottom-8 lg:bottom-32">
                <p className="display-title m-0 max-w-md text-3xl leading-tight sm:text-4xl">A modern working river should not have to be a sacrificed river.</p>
                <p className="mb-0 mt-3 max-w-sm text-xs leading-6 text-white/60">Cargo, conservation and community value must be tested together—not traded off in silence.</p>
              </div>
            </div>
            <div className="relative mt-3 rounded-xl bg-white p-5 text-forest card-shadow lg:absolute lg:-bottom-8 lg:-left-8 lg:mt-0 lg:w-[250px]">
              <p className="eyebrow m-0 text-clay">Current phase</p>
              <p className="mb-0 mt-3 text-base font-extrabold">Research before pilot</p>
              <p className="mb-0 mt-2 text-[11px] leading-5 text-ink/50">No route approval, funding or environmental benefit is being claimed.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest text-white">
        <div className="container-shell grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          <article className="py-8 md:pr-8 lg:py-10">
            <p className="display-title m-0 text-5xl text-leaf">114–1,000+</p>
            <p className="mb-0 mt-3 text-sm leading-6 text-white/65">NTU turbidity range reported across sampled Ankobra basin locations in a 2026 satellite and field study. Conditions vary by location.</p>
            <Link href="/evidence" className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45 no-underline hover:text-leaf">Read the study <ArrowUpRight size={11} /></Link>
          </article>
          <article className="py-8 md:px-8 lg:py-10">
            <p className="display-title m-0 text-5xl text-leaf">At least 16%</p>
            <p className="mb-0 mt-3 text-sm leading-6 text-white/65">COCOBOD’s projected fall in 2026/27 cocoa output, with illegal mining among several pressures—not the only cause.</p>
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
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> The working idea</p>
              <h2 className="display-title mb-0 mt-5 text-4xl leading-[1.06] sm:text-5xl">Give the living river an economic job.</h2>
            </div>
            <div>
              <p className="m-0 text-[17px] leading-9 text-ink/70">If cargo can move reliably and safely, part of the value it creates could stay with the river and its communities. That is the hypothesis—not a conclusion.</p>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">The corridor would move food and cocoa, not mining equipment. Former miners could be considered for crew, dock and guard roles, but only with fair pay, training and safe conditions. Tourism is a later possibility, not the foundation.</p>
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
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Revised delivery sequence</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Transition first. Boats second.</h2>
            </div>
            <p className="m-0 max-w-xl text-sm leading-8 text-ink/60">The route starts with people and evidence. Private employers, not the corridor itself, build the operating workforce—but only after Year 1 tests what workers need and what cargo customers will pay.</p>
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
          <div className="relative">
            <div className="relative h-[430px] overflow-hidden rounded-[100px_20px_20px_20px] sm:h-[520px]">
              <Image src="/images/community-restoration.jpg" alt="Illustrative image of community members planting along a restored riverbank" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/65 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-7 right-4 rounded-xl bg-leaf p-5 text-forest card-shadow sm:right-7">
              <Sprout size={22} />
              <p className="mb-0 mt-2 max-w-[220px] text-xs font-extrabold leading-5">Restoration must be measured after planting—not just photographed on planting day.</p>
            </div>
          </div>

          <div>
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> A working allocation to retest</p>
            <h2 className="display-title mb-0 mt-5 text-4xl leading-[1.05] sm:text-5xl">Make the river’s share visible.</h2>
            <p className="mb-0 mt-6 max-w-lg text-sm leading-8 text-ink/60">The earlier concept assigned <strong className="text-ink">15% of operating revenue</strong>—not profit—to three public purposes. Under private operation, the fee base and shares must be renegotiated and legally approved; no money has been collected or promised.</p>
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
            <div className="note-strip mt-8">Upkeep and guards also need funding. Phase 0 must test whether the remaining revenue can cover operations, maintenance and safety without hiding a permanent subsidy.</div>
            <Link href="/economics" className="btn-secondary mt-7">Open the financial assumptions <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Honesty is part of the design</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What this proposal is not.</h2>
              <p className="mb-0 mt-5 max-w-lg text-sm leading-8 text-ink/55">A corridor may create one alternative and one funding stream. It cannot, by itself, remove the incentives and governance failures behind illegal mining.</p>
              <div className="mt-8 space-y-3">
                {NOT_CLAIMS.map((claim) => (
                  <div key={claim} className="flex items-start gap-3 rounded-lg bg-cream p-4">
                    <X size={16} className="mt-0.5 shrink-0 text-clay" />
                    <p className="m-0 text-xs leading-6 text-ink/65">{claim}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-forest p-7 text-white sm:p-9">
              <span className="status-pill"><span className="size-1.5 rounded-full bg-leaf" /> Archived model warning</span>
              <h3 className="display-title mb-0 mt-6 text-4xl">The old economics do not close.</h3>
              <p className="mb-0 mt-5 text-sm leading-8 text-white/60">The previous owner-operator spreadsheet remains EBITDA-negative before grants in Years 1, 3 and 5. The private-operator model now needs to be rebuilt; these old results are a warning, not a revised forecast.</p>
              <div className="mt-7 grid grid-cols-3 gap-3 border-y border-white/15 py-6">
                {[
                  ["Year 1", "−GHS 696k"],
                  ["Year 3", "−GHS 799k"],
                  ["Year 5", "−GHS 373k"],
                ].map(([year, value]) => (
                  <div key={year}>
                    <p className="m-0 text-[9px] font-bold uppercase tracking-wider text-white/40">{year} · EBITDA</p>
                    <p className="mb-0 mt-2 text-sm font-extrabold text-leaf sm:text-base">{value}</p>
                  </div>
                ))}
              </div>
              <p className="mb-0 mt-4 text-[10px] leading-5 text-white/40">Legacy spreadsheet outputs, not forecasts. The revised model must price the private-operator and worker-transition design separately.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/economics" className="btn-light">Inspect the model reset <ArrowRight size={16} /></Link>
                <Link href="/transition" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10"><BriefcaseBusiness size={15} /> See the jobs plan</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#102f34] py-20 text-white lg:py-28">
        <div className="grid-pattern pointer-events-none absolute inset-0" />
        <div className="container-shell relative">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-leaf"><span className="h-px w-8 bg-leaf" /> Research before promises</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Nine questions before two boats.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-white/50">A proposed pilot would use 2 docks and 2 boats for 6–12 months, but only if the evidence supports it.</p>
          </div>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Waves, title: "Can the river carry it?", text: "Hydrology, navigability and environmental constraints." },
              { icon: Boxes, title: "Will cargo owners use it?", text: "Demand, reliability, insurance and total logistics cost." },
              { icon: Landmark, title: "Can it be governed?", text: "Permits, security, accountability and community consent." },
              { icon: LifeBuoy, title: "Can it be safe?", text: "Boat design, crew competence, rescue and maintenance." },
              { icon: GraduationCap, title: "Can workers move first?", text: "Year 1 bridge work, earnings evidence, private hiring and measurable retention." },
              { icon: FlaskConical, title: "Can recovery be measured?", text: "Baselines for water, habitat, livelihoods and restoration." },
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
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Meet, question and sign.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="overflow-hidden rounded-2xl border border-black/10 bg-cream">
              <div className="relative h-56">
                <Image src="/images/modern-river-event.jpg" alt="Modern open-air river research seminar concept" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-forest">Events & seminars</span>
              </div>
              <div className="p-7">
                <h3 className="mb-0 text-2xl font-extrabold">Come with a hard question.</h3>
                <p className="mb-0 mt-3 text-sm leading-7 text-ink/55">Explore proposed seminars on worker transition, dry-season navigation, safe dialogue and modern boat and dock design. Share an event or report for moderation.</p>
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
                <p className="mb-0 mt-3 text-sm leading-7 text-white/55">Sign the demonstration petition for independent research, voluntary worker transition and community oversight. Your email stays private.</p>
                <Link href="/petitions" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-leaf no-underline">Read & sign <ArrowRight size={15} /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-leaf py-16">
        <div className="container-shell flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow m-0 text-forest"><span className="size-2 rounded-full bg-forest" /> Challenge the proposal</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">What would make this useful—or make it fail?</h2>
            <p className="mb-0 mt-3 max-w-2xl text-sm leading-7 text-forest/65">Share a perspective without publishing your name, phone number or accusations. Contributions are moderated before anything appears.</p>
          </div>
          <Link href="/voices" className="btn-primary shrink-0">Add your voice <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
