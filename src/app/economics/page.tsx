import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeInfo, CircleDollarSign, FileWarning, Info, Landmark, PackageCheck, RefreshCcw, Ship, TrendingDown, Users } from "lucide-react";
import { TariffWorksheet } from "@/components/transition-calculators";
import { EBITDA_CASES, ECONOMIC_INPUTS } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Open financial model",
  description: "Archived economics and a transparent reset for the Ankobra Blue Corridor’s private-operator, worker-transition and tariff model.",
};

const OLD_SCENARIOS = [
  { name: "Base tariff", assumption: "GHS 3.50/t-km", result: "−GHS 373,000", note: "Legacy Year 5 EBITDA before grants." },
  { name: "Modelled break-even tariff", assumption: "About GHS 3.85/t-km", result: "≈ break-even", note: "Legacy Year 5 estimate; demand was not proven." },
  { name: "Higher tariff", assumption: "GHS 4.50/t-km", result: "+GHS 688,000", note: "Legacy Year 5 EBITDA before grants." },
  { name: "Low demand", assumption: "Downside volume case", result: "−GHS 1.06m", note: "Legacy Year 5 EBITDA before grants." },
  { name: "High demand", assumption: "Upside volume case", result: "+GHS 439,000", note: "Legacy Year 5 EBITDA before grants." },
];

export default function EconomicsPage() {
  return (
    <main>
      <section className="bg-forest text-white">
        <div className="container-shell py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="eyebrow m-0 text-leaf"><RefreshCcw size={14} /> Model reset · Ghana cedis</p>
              <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">New jobs model. Same need for honest maths.</h1>
              <p className="mb-0 mt-6 max-w-2xl text-[15px] leading-8 text-white/60">Private businesses will employ the operating workforce. The corridor will regulate and guide. That change requires a new tariff and payroll model; the old spreadsheet cannot simply be relabelled as proof.</p>
            </div>
            <div className="rounded-xl border border-gold/30 bg-gold/10 p-5">
              <FileWarning size={21} className="text-gold" />
              <p className="mb-0 mt-4 text-xs leading-6 text-white/70"><strong className="text-white">Unaudited student working estimates.</strong> Figures on this page come from a rough, AI-assisted model and new design assumptions. They may contain errors and are not forecasts, quotations, wage offers, funding commitments or investment advice.</p>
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
              { icon: Users, title: "Transition partners", text: "Research grants, training institutions and—only if agreed—COCOBOD or other incentives support worker transition and public goods." },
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
          <div className="mt-7 flex items-start gap-3 rounded-xl border border-gold/35 bg-gold/10 p-5">
            <Info size={18} className="mt-0.5 shrink-0 text-[#80601c]" />
            <p className="m-0 text-xs leading-6 text-ink/65"><strong>Do not mix the two models.</strong> The archived spreadsheet assumed a different employment and operating structure. Its EBITDA, cash and direct-job figures must not be presented as outputs of the revised private-operator proposal.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Tariff reset</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Start with full cost, then test what cocoa can bear.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">The announced cocoa producer price of <strong className="text-ink">GHS 42,400 per tonne</strong> is context for customer economics. It is not, by itself, a formula for a transport tariff.</p>
              <p className="mb-0 mt-4 text-sm leading-8 text-ink/55">A COCOBOD-funded incentive for verified former-miner retention is a proposal to negotiate. It must not appear as committed income until its amount, duration, eligibility, verification and payment source are agreed.</p>
            </div>
            <div>
              <div className="rounded-xl bg-forest p-6 text-white sm:p-8">
                <p className="eyebrow m-0 text-leaf">Required tariff identity · annual model</p>
                <p className="mb-0 mt-5 text-lg font-extrabold leading-8">Tariff per paid tonne-km =</p>
                <p className="mb-0 mt-3 text-sm leading-8 text-white/65">(operating + safety + maintenance + restoration + transition costs − committed non-tariff revenue − committed transition incentives) ÷ annual paid tonne-km.</p>
                <p className="mb-0 mt-5 border-t border-white/15 pt-5 text-[11px] leading-6 text-white/45">Then test whether that tariff is competitive with road and acceptable to cargo owners. Cost recovery alone does not create demand.</p>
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
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Archived spreadsheet · not the revised model</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">The old base case lost money.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/50">These figures remain useful as a warning about the previous structure. They are not revised EBITDA, financing needs or job forecasts.</p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {EBITDA_CASES.map((item) => (
              <article key={item.year} className="rounded-xl border border-clay/20 bg-white p-7">
                <div className="flex items-center justify-between">
                  <p className="m-0 text-xs font-extrabold uppercase tracking-wider text-ink/40">{item.year} · archived</p>
                  <TrendingDown size={19} className="text-clay" />
                </div>
                <p className="display-title mb-0 mt-7 text-4xl text-clay">{item.display}</p>
                <p className="mb-0 mt-3 text-[11px] leading-5 text-ink/45">EBITDA before grants · rounded placeholder output</p>
              </article>
            ))}
          </div>

          <div className="mt-6 space-y-3 md:hidden">
            {OLD_SCENARIOS.map((scenario) => (
              <article key={scenario.name} className="rounded-xl border border-black/10 bg-white p-4">
                <h3 className="text-base font-extrabold">{scenario.name}</h3>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-xs text-ink/60">Assumption</dt><dd className="mt-1">{scenario.assumption}</dd></div>
                  <div><dt className="text-xs text-ink/60">Year 5 result</dt><dd className="mt-1 font-extrabold">{scenario.result}</dd></div>
                </dl>
                <p className="mt-3 border-t border-black/10 pt-3 text-xs leading-5 text-ink/60">{scenario.note}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 hidden overflow-x-auto rounded-xl border border-black/10 bg-white md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Archived scenarios, assumptions, Year 5 results and limits</caption>
              <thead>
                <tr className="border-b border-black/10 bg-forest text-white">
                  <th className="p-5 text-[10px] font-extrabold uppercase tracking-wider">Archived scenario</th>
                  <th className="p-5 text-[10px] font-extrabold uppercase tracking-wider">Assumption</th>
                  <th className="p-5 text-[10px] font-extrabold uppercase tracking-wider">Year 5 result</th>
                  <th className="p-5 text-[10px] font-extrabold uppercase tracking-wider">Limit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/8">
                {OLD_SCENARIOS.map((scenario) => (
                  <tr key={scenario.name}>
                    <td className="p-5 text-sm font-extrabold">{scenario.name}</td>
                    <td className="p-5 text-xs text-ink/60">{scenario.assumption}</td>
                    <td className={`p-5 text-sm font-extrabold ${scenario.result.startsWith("+") ? "text-forest" : scenario.result.startsWith("−") ? "text-clay" : "text-ink"}`}>{scenario.result}</td>
                    <td className="p-5 text-[11px] leading-5 text-ink/45">{scenario.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl bg-[#efe2d8] p-6">
              <p className="eyebrow m-0 text-clay">Archived cash warning</p>
              <p className="display-title mb-0 mt-4 text-4xl">About −GHS 6.2m</p>
              <p className="mb-0 mt-3 text-xs leading-6 text-ink/60">Year 5 “unfunded” closing cash in the old model summary, with <strong>50% capital grants assumed</strong>. Its financing treatment still needs checking against the workbook and must be rebuilt for private operators.</p>
            </div>
            <div className="rounded-xl bg-white p-6">
              <p className="eyebrow m-0 text-forest">Archived direct jobs</p>
              <p className="display-title mb-0 mt-4 text-4xl">48 roles by Year 5</p>
              <p className="mb-0 mt-3 text-xs leading-6 text-ink/60">24 boat crew, 12 dock staff and 12 guards under the previous structure, plus up to about 60 private-boat crew. This is not the revised 100–200+ ecosystem target.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="assumptions" className="scroll-mt-36 bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Surviving physical assumptions</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Inputs that still need evidence.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">The private-operator reset does not make route length, boat capacity, fuel use or customer demand any more certain.</p>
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
              <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">Placeholder research budget across nine packages. It must now include worker earnings, safe dialogue and transition design. Scope, supervision and procurement are not confirmed.</p>
            </div>
            <div className="rounded-2xl bg-white p-7 sm:p-9">
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Year 2 · Conditional pilot</p>
              <p className="display-title mb-0 mt-5 text-5xl">About GHS 1.77m</p>
              <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">Placeholder pilot need before grants for 2 docks and 2 boats. Private ownership, leasing and support costs may change this figure. No funding is secured.</p>
            </div>
          </div>
          <div className="mt-6 rounded-xl border border-clay/25 bg-clay/5 p-6">
            <div className="flex items-start gap-4">
              <BadgeInfo size={21} className="mt-0.5 shrink-0 text-clay" />
              <div>
                <h3 className="m-0 text-base font-extrabold">The jobs target changes the funding question.</h3>
                <p className="mb-0 mt-2 text-sm leading-7 text-ink/60">A 100–200+ role ecosystem needs payroll, training and support costs that the archived model did not prove. Each facility and service must have an employer and revenue source. The target cannot be reached by adding speculative jobs to a slide.</p>
                <Link href="/transition#target" className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-forest no-underline">Build and test the jobs target <ArrowRight size={14} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-leaf py-16">
        <div className="container-shell flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow m-0 text-forest"><span className="size-2 rounded-full bg-forest" /> Help rebuild the model</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">Bring a real cargo quote, wage requirement or operating cost.</h2>
            <p className="mb-0 mt-3 max-w-2xl text-sm leading-7 text-forest/65">The next version needs private-operator costs and credible worker evidence—not more precise-looking guesses.</p>
          </div>
          <Link href="/voices" className="btn-primary shrink-0">Challenge an assumption <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
