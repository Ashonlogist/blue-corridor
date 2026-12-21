import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  ClipboardCheck,
  Factory,
  GraduationCap,
  HandCoins,
  HardHat,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Sprout,
  UserCheck,
  Users,
  Waves,
} from "lucide-react";
import { TransitionWageCalculator, WorkforceTargetWorksheet } from "@/components/transition-calculators";
import { TRANSITION_STANDARDS, WORKER_PATHWAYS, WORKFORCE_ECOSYSTEM } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Worker transition & jobs",
  description: "A concrete pathway for entry-level mining workers: Year 1 bridge work, private-sector training and hiring standards, and a testable 100–200+ jobs target.",
};

const YEAR_ONE_ACTIONS = [
  {
    icon: Users,
    title: "Start with confidential worker research",
    text: "Voluntary interviews with diggers, carriers, washers and repairers establish roles, daily earnings, seasonality, dependants, skills and what would make a formal job acceptable. No public register of miners.",
    result: "A segmented worker baseline—not a single ‘former miner’ stereotype.",
  },
  {
    icon: Sprout,
    title: "Fund bridge work before the boats",
    text: "If research and livelihood funding allow, offer paid, time-limited restoration, riverbank and community water-steward placements in Year 1. These must be safe, useful jobs with real supervision—not unpaid volunteering.",
    result: "A lawful income option while the longer cargo case is tested.",
  },
  {
    icon: GraduationCap,
    title: "Train against actual vacancies",
    text: "Private operators and training providers define the required skills, then offer supervised apprenticeships in cargo handling, deck work, engine maintenance, safety and environmental monitoring.",
    result: "A training record tied to an interview or vacancy, not a certificate for its own sake.",
  },
  {
    icon: HandCoins,
    title: "Negotiate the earnings bridge",
    text: "Test whether cargo tariffs, training support and a possible COCOBOD retention incentive can fund competitive offers. No incentive is counted as revenue until an institution commits in writing.",
    result: "A costed offer that workers can compare with mining before deciding.",
  },
];

export default function TransitionPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-forest text-white">
        <div className="grid-pattern absolute inset-0" />
        <div className="container-shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div>
            <p className="eyebrow m-0 text-leaf"><HardHat size={14} /> Worker transition & livelihoods</p>
            <h1 className="display-title mb-0 mt-6 text-[clamp(3.2rem,6vw,5.5rem)] leading-[0.98]">A way out must work before it can persuade.</h1>
            <p className="mb-0 mt-7 max-w-xl text-[15px] leading-8 text-white/60">The revised proposal starts with entry-level mining workers, not only boat owners or skilled technicians. It tests immediate bridge work, private-sector hiring and pay that workers can actually compare with galamsey.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#year-one" className="btn-light">See Year 1 actions <ArrowRight size={16} /></a>
              <a href="#target" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">Test the jobs target</a>
            </div>
          </div>
          <div className="relative">
            <div className="relative h-[390px] overflow-hidden rounded-[90px_20px_20px_20px] sm:h-[450px]">
              <Image src="/images/community-restoration.jpg" alt="Illustrative community restoration work" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <p className="m-0 text-lg font-extrabold">Private employers hire. The corridor sets and checks the deal.</p>
                <p className="mb-0 mt-2 text-xs leading-6 text-white/60">Concept image · Bridge work and jobs are proposals, not current vacancies.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="container-shell grid gap-6 py-8 md:grid-cols-3 md:divide-x md:divide-black/10">
          <div className="md:pr-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Starting assumption to verify</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Roughly GHS 250–500/day for some diggers and carriers</p>
          </div>
          <div className="md:px-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Immediate window</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Year 1 bridge work before the Year 2 pilot</p>
          </div>
          <div className="md:pl-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Year 5 planning target</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">100–200+ ecosystem roles—currently unmodelled</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Who the transition starts with</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">The labour that makes illegal mining possible.</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/60">Diggers, carriers, washers and repairers carry much of the physical risk but may have less control over the operation. A credible transition must offer this group a practical route out.</p>
            <div className="note-strip mt-7">The GHS 250–500 daily range is a rough project estimate for some roles, not a verified average. Actual earnings may be irregular, seasonal, shared, deducted or linked to output. Phase 0 must measure them confidentially.</div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {WORKER_PATHWAYS.map((pathway) => (
              <article key={pathway.from} className="rounded-xl border border-black/10 bg-white p-6">
                <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">From · {pathway.from}</p>
                <h3 className="mb-0 mt-4 text-base font-extrabold leading-snug">{pathway.to}</h3>
                <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{pathway.bridge}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="year-one" className="scroll-mt-36 bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Immediate measures · Year 1</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Do not make people wait for the boats.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-ink/55">The pilot is conditional and starts no earlier than Year 2. Year 1 should still produce useful research, relationships and—if funding is secured—paid alternatives.</p>
          </div>
          <div className="mt-11 grid gap-5 md:grid-cols-2">
            {YEAR_ONE_ACTIONS.map((action, index) => {
              const Icon = action.icon;
              return (
                <article key={action.title} className="relative rounded-xl border border-black/10 bg-cream p-7">
                  <span className="absolute right-6 top-6 font-mono text-[11px] text-ink/25">0{index + 1}</span>
                  <span className="grid size-11 place-items-center rounded-full bg-white text-forest"><Icon size={20} /></span>
                  <h3 className="mb-0 mt-6 text-xl font-extrabold">{action.title}</h3>
                  <p className="mb-0 mt-4 text-[13px] leading-7 text-ink/60">{action.text}</p>
                  <p className="mb-0 mt-5 border-t border-black/10 pt-4 text-[11px] font-bold leading-6 text-forest">Output · {action.result}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-7 flex items-start gap-3 rounded-xl border border-clay/25 bg-clay/5 p-5">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-clay" />
            <p className="m-0 text-xs leading-6 text-ink/65"><strong>Voluntary means voluntary.</strong> Participation must not require a confession or a promise of immunity. Research and training are not a substitute for lawful enforcement, and public communication must not present participants as criminals.</p>
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> The employment compact</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">A job title is not enough.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">Private boat operators, factories and service businesses pay their own workers. The corridor’s role is to set participation standards, publish compliance and stop public support where employers fail.</p>
              <p className="mb-0 mt-4 text-sm leading-8 text-ink/55">Community agreements with chiefs and youth representatives should include transparent local hiring targets and worker representation. They should not become blanket job guarantees or a way for local elites to allocate every vacancy.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {TRANSITION_STANDARDS.map((standard) => (
                <div key={standard} className="flex items-start gap-3 rounded-xl bg-white p-4">
                  <Check size={15} className="mt-0.5 shrink-0 text-forest" />
                  <p className="m-0 text-xs leading-6 text-ink/65">{standard}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Test the offer, not just the slogan <span className="h-px w-8 bg-forest" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Can formal work compete?</h2>
            <p className="mb-0 mt-5 text-sm leading-7 text-ink/55">The calculator separates the earnings question from the business case. Use it with worker evidence, then cost the full payroll and support package.</p>
          </div>
          <div className="mx-auto mt-11 max-w-4xl">
            <TransitionWageCalculator />
          </div>
        </div>
      </section>

      <section id="target" className="scroll-mt-36 bg-[#102f34] py-20 text-white lg:py-28">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow m-0 text-leaf"><span className="h-px w-8 bg-leaf" /> Revised employment ambition</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">100–200+ roles must be built, not asserted.</h2>
            </div>
            <div>
              <p className="m-0 text-sm leading-8 text-white/60">The earlier spreadsheet described <strong className="text-white">48 direct corridor roles by Year 5</strong> under its previous structure. The revised planning target is <strong className="text-white">100–200+ roles across a wider ecosystem</strong>. It is not yet a model output, a funded commitment or a guarantee of jobs for former miners.</p>
              <p className="mb-0 mt-4 text-sm leading-8 text-white/60">The increase has to come from identifiable private activity and costed public functions. Every role needs an employer, payroll source, skill requirement and safe working conditions.</p>
            </div>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFORCE_ECOSYSTEM.map((role) => (
              <div key={role} className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/5 p-4">
                <BriefcaseBusiness size={17} className="shrink-0 text-leaf" />
                <p className="m-0 text-xs leading-5 text-white/70">{role}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <WorkforceTargetWorksheet />
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow m-0 text-clay"><Factory size={14} /> Processing as a separate test</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">More buyers, only if the supply and safeguards are real.</h2>
            <p className="mb-0 mt-6 text-sm leading-8 text-ink/60">Phase 0 can assess whether up to about <strong>three cocoa processing points</strong> along the corridor make sense, or whether one new facility is justified where existing capacity is inadequate. This is a feasibility question—not a promise to build three plants.</p>
            <p className="mb-0 mt-4 text-sm leading-8 text-ink/60">Each site would need cocoa supply, energy, water, wastewater and waste plans, road and river access, labour standards, environmental approval and a credible buyer. The aim is to add local value, not simply shift pressure from COCOBOD to farmers or the river.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: ClipboardCheck, title: "Supply before concrete", text: "Map existing plants, capacity, seasonal cocoa volumes and competing buyers before choosing a site." },
              { icon: Waves, title: "No new pollution load", text: "Assess process water, effluent, solid waste and flood risk before any approval." },
              { icon: UserCheck, title: "Local hiring with open selection", text: "Publish roles, pay ranges, required skills and selection dates so opportunities are not captured by a few insiders." },
              { icon: Scale, title: "Separate gold-processing decision", text: "Mercury-free processing requires its own recovery, exposure, tailings, cost and legal trials. Cocoa plants do not prove that concept." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-xl border border-black/10 bg-white p-6">
                  <Icon size={21} className="text-forest" />
                  <h3 className="mb-0 mt-5 text-base font-extrabold">{item.title}</h3>
                  <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-leaf py-16">
        <div className="container-shell flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow m-0 text-forest"><HeartHandshake size={14} /> Measure whether people actually stay out</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">Track retention and earnings, not just training attendance.</h2>
            <p className="mb-0 mt-3 max-w-2xl text-sm leading-7 text-forest/65">With consent and independent safeguards, evaluate 6- and 12-month outcomes: paid days, net earnings, safety, job retention and voluntary movement away from illegal mining. Publish only aggregated results.</p>
          </div>
          <Link href="/voices" className="btn-primary shrink-0">Challenge the transition plan <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
