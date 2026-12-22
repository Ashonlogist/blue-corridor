import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeInfo, CircleDollarSign, Landmark, PackageCheck, Ship, TrendingDown, Users } from "lucide-react";
import { TariffWorksheet } from "@/components/transition-calculators";
import { EBITDA_CASES, ECONOMIC_INPUTS } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Open financial model",
  description: "Freight tariffs, research and pilot budgets, and the cost of staffing a privately operated Ankobra cargo service.",
};

const OLD_SCENARIOS = [
  { name: "Base tariff", assumption: "GHS 3.50/t-km", result: "−GHS 373,000" },
  { name: "Modelled break-even tariff", assumption: "About GHS 3.85/t-km", result: "≈ break-even" },
  { name: "Higher tariff", assumption: "GHS 4.50/t-km", result: "+GHS 688,000" },
  { name: "Low demand", assumption: "Downside volume case", result: "−GHS 1.06m" },
  { name: "High demand", assumption: "Upside volume case", result: "+GHS 439,000" },
];

export default function EconomicsPage() {
  return (
    <main>
      <section className="bg-forest text-white">
        <div className="container-shell py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="eyebrow m-0 text-leaf"><CircleDollarSign size={14} /> Financial plan · Ghana cedis</p>
              <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">What would it cost to carry a tonne of cocoa?</h1>
              <p className="mb-0 mt-6 max-w-2xl text-[15px] leading-8 text-white/60">In the private-operator plan, freight charges need to cover boats, crews and upkeep, with a share for river works. Use the worksheet to see how cargo volume and route length affect the rate.</p>
            </div>
            <div className="rounded-xl border border-gold/30 bg-gold/10 p-5">
              <PackageCheck size={21} className="text-gold" />
              <p className="mb-0 mt-4 text-xs leading-6 text-white/70"><strong className="text-white">A worked estimate.</strong> At GHS 3.50 per tonne-kilometre, carrying one tonne of cocoa for 40 km would cost GHS 140.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-shell">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: Ship, title: "Private operators", text: "Own or lease boats and facilities, employ and pay workers, and carry the operating risks assigned in their contracts." },
              { icon: Landmark, title: "Corridor authority", text: "Set participation rules, monitor cargo and labour standards, and collect only fees that are legally approved and publicly accounted for." },
              { icon: Users, title: "Transition partners", text: "The plan calls for research grants and training support to help workers move into paid placements and private employment." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-xl border border-black/10 bg-white p-6">
                  <Icon size={22} className="text-forest" />
                  <h2 className="mb-0 mt-5 text-lg font-extrabold">{item.title}</h2>
                  <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Freight pricing</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Compare the river rate with the road rate.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">The 2026/27 cocoa producer price of <strong className="text-ink">GHS 42,400 per tonne</strong> gives growers a way to compare the cost of moving a tonne with the value of the crop.</p>
              <p className="mb-0 mt-4 text-sm leading-8 text-ink/55">One option is a COCOBOD incentive for employers who retain former mining workers. Count it as income only under a written agreement covering the rate, duration, eligibility and source of payment.</p>
            </div>
            <div>
              <div className="rounded-xl bg-forest p-6 text-white sm:p-8">
                <p className="eyebrow m-0 text-leaf">Annual cost-recovery formula</p>
                <p className="mb-0 mt-5 text-lg font-extrabold leading-8">Tariff per paid tonne-km =</p>
                <p className="mb-0 mt-3 text-sm leading-8 text-white/65">(operating + safety + maintenance + restoration + transition costs − committed non-tariff revenue − committed transition incentives) ÷ annual paid tonne-km.</p>
                <p className="mb-0 mt-5 border-t border-white/15 pt-5 text-[11px] leading-6 text-white/45">Compare this rate with a road quote for the same load, including handling, insurance and any empty return trip.</p>
              </div>
              <div className="mt-5">
                <TariffWorksheet />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Archived owner-operator model</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">How the earlier model performed.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/50">With a single owner-operator, the base case estimated operating losses before grants in Years 1, 3 and 5. The scenarios show how Year 5 earnings before interest, tax, depreciation and amortisation (EBITDA) varied with tariff and demand.</p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {EBITDA_CASES.map((item) => (
              <article key={item.year} className="rounded-xl border border-clay/20 bg-white p-7">
                <div className="flex items-center justify-between">
                  <p className="m-0 text-xs font-extrabold uppercase tracking-wider text-ink/40">{item.year} · archived</p>
                  <TrendingDown size={19} className="text-clay" />
                </div>
                <p className="display-title mb-0 mt-7 text-4xl text-clay">{item.display}</p>
                <p className="mb-0 mt-3 text-[11px] leading-5 text-ink/45">Estimated EBITDA before grants</p>
              </article>
            ))}
          </div>

          <div className="mt-6 space-y-3 md:hidden">
            {OLD_SCENARIOS.map((scenario) => (
              <article key={scenario.name} className="rounded-xl border border-black/10 bg-white p-4">
                <h3 className="text-base font-extrabold">{scenario.name}</h3>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-xs text-ink/60">Assumption</dt><dd className="mt-1">{scenario.assumption}</dd></div>
                  <div><dt className="text-xs text-ink/60">Year 5 EBITDA before grants</dt><dd className="mt-1 font-extrabold">{scenario.result}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-6 hidden overflow-x-auto rounded-xl border border-black/10 bg-white md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Archived owner-operator scenarios: assumptions and estimated Year 5 EBITDA before grants</caption>
              <thead>
                <tr className="border-b border-black/10 bg-forest text-white">
                  <th className="p-5 text-[10px] font-extrabold uppercase tracking-wider">Archived scenario</th>
                  <th className="p-5 text-[10px] font-extrabold uppercase tracking-wider">Assumption</th>
                  <th className="p-5 text-[10px] font-extrabold uppercase tracking-wider">Year 5 EBITDA before grants</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/8">
                {OLD_SCENARIOS.map((scenario) => (
                  <tr key={scenario.name}>
                    <td className="p-5 text-sm font-extrabold">{scenario.name}</td>
                    <td className="p-5 text-xs text-ink/60">{scenario.assumption}</td>
                    <td className={`p-5 text-sm font-extrabold ${scenario.result.startsWith("+") ? "text-forest" : scenario.result.startsWith("−") ? "text-clay" : "text-ink"}`}>{scenario.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl bg-[#efe2d8] p-6">
              <p className="eyebrow m-0 text-clay">Archived closing cash estimate</p>
              <p className="display-title mb-0 mt-4 text-4xl">About −GHS 6.2m</p>
              <p className="mb-0 mt-3 text-xs leading-6 text-ink/60">Estimated Year 5 closing cash before additional financing, <strong>assuming grants cover 50% of capital costs</strong>.</p>
            </div>
            <div className="rounded-xl bg-white p-6">
              <p className="eyebrow m-0 text-forest">Archived direct jobs</p>
              <p className="display-title mb-0 mt-4 text-4xl">48 roles by Year 5</p>
              <p className="mb-0 mt-3 text-xs leading-6 text-ink/60">The earlier estimate comprised 24 boat crew, 12 dock staff and 12 guards. It counted up to about 60 private-boat crew separately.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="assumptions" className="scroll-mt-36 bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Operating estimates</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Distance, load and fuel.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">These inputs give operators and traders a common basis for comparing trip costs. Phase 0 would refine them with river surveys, vessel trials and local freight quotes.</p>
            </div>
            <div className="overflow-hidden rounded-xl border border-black/10">
              {ECONOMIC_INPUTS.map((input, index) => (
                <div key={input.label} className={`grid gap-3 p-5 sm:grid-cols-[1fr_.7fr] sm:items-center ${index % 2 === 0 ? "bg-cream" : "bg-white"}`}>
                  <div>
                    <p className="m-0 text-sm font-extrabold">{input.label}</p>
                    <p className="mb-0 mt-1 text-[11px] leading-5 text-ink/45">{input.note}</p>
                  </div>
                  <p className="m-0 text-left text-base font-extrabold text-forest sm:text-right">{input.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-7 sm:p-9">
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Year 1 · Phase 0</p>
              <p className="display-title mb-0 mt-5 text-5xl">About GHS 1.68m</p>
              <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">Estimated research budget for the nine packages. The detailed budget would include worker interviews, confidential community discussions and the design of paid placements.</p>
            </div>
            <div className="rounded-2xl bg-white p-7 sm:p-9">
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Year 2 · Conditional pilot</p>
              <p className="display-title mb-0 mt-5 text-5xl">About GHS 1.77m</p>
              <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">Estimated pilot funding need before grants, based on two docks and two boats. Compare ownership and leasing costs when pricing the private-operator pilot.</p>
            </div>
          </div>
          <div className="mt-6 rounded-xl border border-clay/25 bg-clay/5 p-6">
            <div className="flex items-start gap-4">
              <BadgeInfo size={21} className="mt-0.5 shrink-0 text-clay" />
              <div>
                <h3 className="m-0 text-base font-extrabold">Budgeting for the Year 5 workforce</h3>
                <p className="mb-0 mt-2 text-sm leading-7 text-ink/60">The 100–200+ role target includes private crews, mechanics, processing staff and restoration workers. Build a payroll for each employer and add training, safety equipment and supervision.</p>
                <Link href="/transition#target" className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-forest no-underline">Open the staffing worksheet <ArrowRight size={14} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-leaf py-16">
        <div className="container-shell flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow m-0 text-forest"><span className="size-2 rounded-full bg-forest" /> Local cost information</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">What does a trip cost on your route?</h2>
            <p className="mb-0 mt-3 max-w-2xl text-sm leading-7 text-forest/65">Share the load, distance and price of a comparable trip, or the pay and equipment a crew would need. Leave out names and private contract details.</p>
          </div>
          <Link href="/voices" className="btn-primary shrink-0">Share a cost comparison <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
