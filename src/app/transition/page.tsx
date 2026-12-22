import type { Metadata } from "next";
import { ConceptFigure } from "@/components/concept-figure";
import Link from "next/link";
import {
  ArrowRight,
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
  description: "The employment plan for mining workers: paid restoration work, training for private-sector roles, wage comparisons and the Year 5 jobs target.",
};

const YEAR_ONE_ACTIONS = [
  {
    icon: Users,
    title: "Start with confidential worker research",
    text: "Ask diggers, carriers, washers and repairers about paid days, deductions, dependants, skills and the terms they would accept. Keep participation voluntary and identities private.",
    result: "An earnings and skills profile for each group.",
  },
  {
    icon: Sprout,
    title: "Fund bridge work before the boats",
    text: "Budget for paid, time-limited placements in riverbank restoration and community water monitoring. Each placement would need a supervisor, equipment and an agreed wage before recruitment.",
    result: "An income option during the route and cargo studies.",
  },
  {
    icon: GraduationCap,
    title: "Match training to employer needs",
    text: "Ask prospective employers which skills they need. Plan supervised apprenticeships in cargo handling, deck work, engine maintenance, safety and environmental monitoring around those requirements.",
    result: "A recognised training record and a route to an interview.",
  },
  {
    icon: HandCoins,
    title: "Price the transition package",
    text: "Compare the wage bill with freight revenue and training support. Include a COCOBOD retention payment in the budget only after a written agreement.",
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
            <h1 className="display-title mb-0 mt-6 text-[clamp(3.2rem,6vw,5.5rem)] leading-[0.98]">From mining work to river livelihoods.</h1>
            <p className="mb-0 mt-7 max-w-xl text-[15px] leading-8 text-white/60">The plan starts with the skills of diggers, carriers, washers and repairers. Paid restoration placements would give workers an income while they train for roles with boat operators and dock businesses.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#year-one" className="btn-light">See Year 1 actions <ArrowRight size={16} /></a>
              <a href="#target" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">Test the jobs target</a>
            </div>
          </div>
          <ConceptFigure
            src="/images/community-restoration.jpg"
            alt="A gloved worker plants a riverbank seedling while a colleague holds a nursery plant"
            subject="Year 1 employment plan"
            title="Paid work along the riverbank."
            caption="Proposed restoration roles include planting seedlings, caring for young trees and recording which plantings survive."
            priority
          />
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="container-shell grid gap-6 py-8 md:grid-cols-3 md:divide-x md:divide-black/10">
          <div className="md:pr-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Estimated mining earnings</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">GHS 250–500/day for some diggers and carriers</p>
          </div>
          <div className="md:px-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">First placements</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">Year 1 · Restoration and water monitoring</p>
          </div>
          <div className="md:pl-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-clay">Year 5 planning target</p>
            <p className="mb-0 mt-2 text-sm font-extrabold">100–200+ roles across corridor businesses and services</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Worker pathways</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Build on the skills people already use.</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/60">Handling loads, repairing engines and working with tools all have uses outside mining. The pathways below match those skills to training and paid work.</p>
            <div className="note-strip mt-7">A daily rate tells only part of the story. Confidential interviews would also cover paid days per month, seasonal changes, deductions and how earnings are shared.</div>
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
              <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Year 1 priorities</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Work and training before the first sailing.</h2>
            </div>
            <p className="m-0 max-w-md text-sm leading-7 text-ink/55">The first year is for interviews, training design and funding paid placements. Workers could take part before a Year 2 pilot decision.</p>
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
            <p className="m-0 text-xs leading-6 text-ink/65"><strong>Participation is voluntary.</strong> Researchers and trainers must not ask participants to admit illegal activity or promise them immunity. Keep participant identities private and enforcement separate from recruitment.</p>
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> The employment compact</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What a worker should expect.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">In the proposed model, each private employer pays its own staff. The corridor would publish hiring standards, check compliance and withdraw public support from employers that breach them.</p>
              <p className="mb-0 mt-4 text-sm leading-8 text-ink/55">Community agreements would set local hiring targets and give workers a voice. Open selection and published pay ranges allow applicants to compare opportunities.</p>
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
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Wage comparison <span className="h-px w-8 bg-forest" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Can formal work compete?</h2>
            <p className="mb-0 mt-5 text-sm leading-7 text-ink/55">Compare monthly gross pay with mining income over the same number of paid days. Add a worker count to estimate an annual payroll.</p>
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
              <p className="eyebrow m-0 text-leaf"><span className="h-px w-8 bg-leaf" /> Year 5 employment target</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Where the jobs would come from.</h2>
            </div>
            <div>
              <p className="m-0 text-sm leading-8 text-white/60">The archived owner-operator model estimated <strong className="text-white">48 direct corridor roles by Year 5</strong>. The private-operator plan targets <strong className="text-white">100–200+ roles across freight, maintenance, processing and restoration</strong>.</p>
              <p className="mb-0 mt-4 text-sm leading-8 text-white/60">Use the worksheet to build a staffing scenario. For each role, identify the employer, funding for pay, training and safety equipment.</p>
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
            <p className="eyebrow m-0 text-clay"><Factory size={14} /> Cocoa processing</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Where could cocoa be processed locally?</h2>
            <p className="mb-0 mt-6 text-sm leading-8 text-ink/60">Phase 0 would compare up to <strong>three cocoa processing points</strong> with the option of a single new facility where existing plants lack capacity.</p>
            <p className="mb-0 mt-4 text-sm leading-8 text-ink/60">For each site, compare cocoa supply and buyer demand with energy, water and transport costs. The assessment also covers wastewater, solid waste, labour standards and environmental permits.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: ClipboardCheck, title: "Cocoa supply and buyers", text: "Map existing plants, capacity, seasonal cocoa volumes and competing buyers before choosing a site." },
              { icon: Waves, title: "Water and waste controls", text: "Assess process water, effluent, solid waste and flood risk before any approval." },
              { icon: UserCheck, title: "Local hiring with open selection", text: "Publish roles, pay ranges, required skills and selection dates so local applicants can compete on equal terms." },
              { icon: Scale, title: "Separate gold-processing decision", text: "Mercury-free gold processing has a separate research package on recovery, worker exposure, tailings, cost and permits." },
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
            <p className="eyebrow m-0 text-forest"><HeartHandshake size={14} /> Six- and twelve-month follow-up</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">What changes for workers after training?</h2>
            <p className="mb-0 mt-3 max-w-2xl text-sm leading-7 text-forest/65">With consent and independent safeguards, evaluate 6- and 12-month outcomes: paid days, net earnings, safety, job retention and voluntary movement away from illegal mining. Publish only aggregated results.</p>
          </div>
          <Link href="/voices" className="btn-primary shrink-0">Comment on the jobs plan <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
