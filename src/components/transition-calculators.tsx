"use client";

import { useMemo, useState } from "react";
import { Calculator, Info, Users } from "lucide-react";

function money(value: number) {
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function TransitionWageCalculator() {
  const [dailyLow, setDailyLow] = useState(250);
  const [dailyHigh, setDailyHigh] = useState(500);
  const [days, setDays] = useState("");
  const [offer, setOffer] = useState("");
  const [workers, setWorkers] = useState("");

  const result = useMemo(() => {
    const paidDays = Number(days);
    const monthlyOffer = Number(offer);
    const cohort = Number(workers);
    if (!days || !offer || paidDays <= 0 || monthlyOffer < 0 || dailyHigh < dailyLow) return null;
    const miningLow = dailyLow * paidDays;
    const miningHigh = dailyHigh * paidDays;
    return {
      miningLow,
      miningHigh,
      gapLow: monthlyOffer - miningLow,
      gapHigh: monthlyOffer - miningHigh,
      replacementLow: miningHigh > 0 ? (monthlyOffer / miningHigh) * 100 : 0,
      replacementHigh: miningLow > 0 ? (monthlyOffer / miningLow) * 100 : 0,
      annualPayroll: cohort > 0 ? monthlyOffer * cohort * 12 : null,
    };
  }, [dailyLow, dailyHigh, days, offer, workers]);

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 card-shadow sm:p-8">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-leaf text-forest"><Calculator size={20} /></span>
        <div>
          <p className="eyebrow m-0 text-clay">Research worksheet</p>
          <h3 className="mb-0 mt-2 text-xl font-extrabold">Test the earnings gap before setting a wage.</h3>
        </div>
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-lg bg-gold/10 p-4">
        <Info size={16} className="mt-0.5 shrink-0 text-[#80601c]" />
        <p className="m-0 text-[11px] leading-6 text-ink/60">GHS 250–500 per day is the project’s rough starting estimate for some entry-level mining roles. It is <strong>not field-verified</strong>. Enter the other assumptions yourself; nothing here is a wage offer.</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="daily-low" className="field-label">Mining daily low · GHS</label>
          <input id="daily-low" type="number" min="0" value={dailyLow} onChange={(event) => setDailyLow(Number(event.target.value))} className="field" />
        </div>
        <div>
          <label htmlFor="daily-high" className="field-label">Mining daily high · GHS</label>
          <input id="daily-high" type="number" min="0" value={dailyHigh} onChange={(event) => setDailyHigh(Number(event.target.value))} className="field" />
        </div>
        <div>
          <label htmlFor="paid-days" className="field-label">Paid mining days per month</label>
          <input id="paid-days" type="number" min="1" max="31" value={days} onChange={(event) => setDays(event.target.value)} className="field" placeholder="Enter days" />
        </div>
        <div>
          <label htmlFor="monthly-offer" className="field-label">Illustrative formal monthly gross · GHS</label>
          <input id="monthly-offer" type="number" min="0" value={offer} onChange={(event) => setOffer(event.target.value)} className="field" placeholder="Enter gross pay" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="worker-count" className="field-label">Workers in this scenario <span className="font-normal text-ink/35">(optional, for payroll)</span></label>
          <input id="worker-count" type="number" min="0" value={workers} onChange={(event) => setWorkers(event.target.value)} className="field" placeholder="Enter number of workers" />
        </div>
      </div>

      {result ? (
        <div className="mt-7 rounded-xl bg-forest p-6 text-white">
          <p className="eyebrow m-0 text-leaf">Illustrative comparison</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-white/45">Estimated mining monthly range</p>
              <p className="display-title mb-0 mt-2 text-3xl text-leaf">{money(result.miningLow)}–{money(result.miningHigh)}</p>
            </div>
            <div>
              <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-white/45">Formal offer replaces</p>
              <p className="display-title mb-0 mt-2 text-3xl">{Math.round(result.replacementLow)}–{Math.round(result.replacementHigh)}%</p>
            </div>
            <div>
              <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-white/45">Offer minus mining low / high</p>
              <p className={`mb-0 mt-2 text-lg font-extrabold ${result.gapLow < 0 || result.gapHigh < 0 ? "text-[#ffc1a8]" : "text-leaf"}`}>{money(result.gapLow)} / {money(result.gapHigh)}</p>
            </div>
            <div>
              <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-white/45">Annual gross payroll</p>
              <p className="mb-0 mt-2 text-lg font-extrabold">{result.annualPayroll === null ? "Add worker count" : money(result.annualPayroll)}</p>
            </div>
          </div>
          <p className="mb-0 mt-5 border-t border-white/15 pt-4 text-[10px] leading-5 text-white/45">Gross pay is not take-home pay. Payroll excludes employer statutory costs, recruitment, training, PPE, supervision and support. Retention depends on more than cash.</p>
        </div>
      ) : (
        <div className="mt-7 rounded-xl border border-dashed border-black/15 bg-cream p-6 text-center text-xs leading-6 text-ink/45">
          Enter paid mining days and a formal monthly gross to calculate the comparison.
        </div>
      )}
    </div>
  );
}

const ROLE_FIELDS = [
  { key: "crew", label: "Private boat crews & cargo handlers" },
  { key: "mechanics", label: "Mechanics, fuel, charging & maintenance" },
  { key: "processing", label: "Processing, packaging & quality roles" },
  { key: "stewards", label: "Restoration & water-steward roles" },
  { key: "other", label: "Cooperative, admin & compliance roles" },
] as const;

type RoleKey = (typeof ROLE_FIELDS)[number]["key"];

export function TariffWorksheet() {
  const [cost, setCost] = useState("");
  const [tonneKm, setTonneKm] = useState("");
  const [otherRevenue, setOtherRevenue] = useState("");
  const [incentive, setIncentive] = useState("");

  const result = useMemo(() => {
    const annualCost = Number(cost);
    const annualTonneKm = Number(tonneKm);
    const committedOther = Number(otherRevenue) || 0;
    const committedIncentive = Number(incentive) || 0;
    if (!cost || !tonneKm || annualCost <= 0 || annualTonneKm <= 0) return null;
    return {
      beforeIncentive: Math.max(0, annualCost - committedOther) / annualTonneKm,
      afterIncentive: Math.max(0, annualCost - committedOther - committedIncentive) / annualTonneKm,
    };
  }, [cost, tonneKm, otherRevenue, incentive]);

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 card-shadow sm:p-8">
      <p className="eyebrow m-0 text-clay">Tariff research worksheet</p>
      <h3 className="mb-0 mt-3 text-xl font-extrabold">What tariff would the operating model require?</h3>
      <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">Enter annual figures from your own cost and demand research. The second result only counts an incentive if it is legally committed and genuinely additional.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="annual-cost" className="field-label">Annual eligible cost · GHS</label>
          <input id="annual-cost" type="number" min="0" value={cost} onChange={(event) => setCost(event.target.value)} className="field" placeholder="Operations, safety, maintenance…" />
        </div>
        <div>
          <label htmlFor="annual-tonnekm" className="field-label">Annual paid tonne-km</label>
          <input id="annual-tonnekm" type="number" min="0" value={tonneKm} onChange={(event) => setTonneKm(event.target.value)} className="field" placeholder="Paid tonnes × paid km" />
        </div>
        <div>
          <label htmlFor="other-revenue" className="field-label">Committed non-tariff revenue · GHS</label>
          <input id="other-revenue" type="number" min="0" value={otherRevenue} onChange={(event) => setOtherRevenue(event.target.value)} className="field" placeholder="0 if none" />
        </div>
        <div>
          <label htmlFor="transition-incentive" className="field-label">Committed transition incentive · GHS</label>
          <input id="transition-incentive" type="number" min="0" value={incentive} onChange={(event) => setIncentive(event.target.value)} className="field" placeholder="0 until committed" />
        </div>
      </div>
      {result ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-cream p-6">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-ink/45">Before transition incentive</p>
            <p className="display-title mb-0 mt-3 text-4xl text-forest">GHS {result.beforeIncentive.toFixed(2)}<span className="font-sans text-xs font-bold text-ink/45">/t-km</span></p>
          </div>
          <div className="rounded-xl bg-forest p-6 text-white">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-white/45">After committed incentive</p>
            <p className="display-title mb-0 mt-3 text-4xl text-leaf">GHS {result.afterIncentive.toFixed(2)}<span className="font-sans text-xs font-bold text-white/45">/t-km</span></p>
          </div>
        </div>
      ) : (
        <div className="mt-7 rounded-xl border border-dashed border-black/15 bg-cream p-6 text-center text-xs leading-6 text-ink/45">Enter annual eligible cost and paid tonne-km to calculate a required tariff.</div>
      )}
      <p className="mb-0 mt-5 text-[10px] leading-5 text-ink/40">This is cost recovery arithmetic, not a market price. Compare the result with road quotes, cargo-owner willingness to pay, cocoa economics and the cost of empty return trips.</p>
    </div>
  );
}

export function WorkforceTargetWorksheet() {
  const [roles, setRoles] = useState<Record<RoleKey, string>>({ crew: "", mechanics: "", processing: "", stewards: "", other: "" });
  const total = ROLE_FIELDS.reduce((sum, role) => sum + Math.max(0, Number(roles[role.key]) || 0), 0);
  const status = total === 0 ? "empty" : total < 100 ? "below" : total <= 200 ? "within" : "above";

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 card-shadow sm:p-8">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-leaf text-forest"><Users size={20} /></span>
        <div>
          <p className="eyebrow m-0 text-clay">Target-building worksheet</p>
          <h3 className="mb-0 mt-2 text-xl font-extrabold">What would 100–200+ jobs actually require?</h3>
        </div>
      </div>
      <p className="mb-0 mt-4 text-xs leading-6 text-ink/55">Enter your own operating assumptions. This worksheet calculates a total; it does not validate the business case or guarantee that every role can go to a former miner.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {ROLE_FIELDS.map((role) => (
          <div key={role.key} className={role.key === "other" ? "sm:col-span-2" : ""}>
            <label htmlFor={`role-${role.key}`} className="field-label">{role.label}</label>
            <input
              id={`role-${role.key}`}
              type="number"
              min="0"
              value={roles[role.key]}
              onChange={(event) => setRoles((current) => ({ ...current, [role.key]: event.target.value }))}
              className="field"
              placeholder="0"
            />
          </div>
        ))}
      </div>
      <div className={`mt-7 rounded-xl p-6 ${status === "within" ? "bg-leaf text-forest" : "bg-cream text-ink"}`}>
        <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider opacity-60">Calculated ecosystem roles</p>
        <p className="display-title mb-0 mt-2 text-5xl">{total}</p>
        <p className="mb-0 mt-3 text-xs font-bold leading-6">
          {status === "empty" && "Add role assumptions to test the target."}
          {status === "below" && "Below the 100-role planning threshold. Identify more real roles or revise the target."}
          {status === "within" && "Within the 100–200 planning range. Payroll, funding and demand still need proof."}
          {status === "above" && "Above 200 roles. The operating case and evidence burden become even larger."}
        </p>
      </div>
    </div>
  );
}
