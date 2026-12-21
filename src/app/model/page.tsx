import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CircleAlert,
  ClipboardCheck,
  Factory,
  FileCheck2,
  Gavel,
  Landmark,
  LifeBuoy,
  MapPinned,
  PackageX,
  Radar,
  Recycle,
  Ship,
  ShipWheel,
  Sprout,
  Store,
  Users,
  Waves,
} from "lucide-react";
import { DELIVERY_MODEL } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "The proposed model",
  description: "How a licensed, GPS-tracked cargo corridor could connect cocoa and food transport with river protection, restoration and local work on the Ankobra.",
};

const DESIGN_PARTS = [
  {
    icon: Ship,
    eyebrow: "Vessel",
    title: "A modern standard boat, built and tested in Ghana",
    text: "Private operators would buy or lease a standard Ghanaian-built design, with aluminium, efficient diesel and hybrid options compared. Capacity is still to be engineered. Approved drawings, GPS, manifests and maintenance records would be conditions of participation.",
    foot: "Propulsion, capacity, battery safety and maintenance must suit local skills, routes and regulation.",
  },
  {
    icon: MapPinned,
    eyebrow: "Docks",
    title: "Climate-responsive docks with shared protection",
    text: "A modular timber-and-aluminium dock concept would combine shade, safe gangways, cargo handling and public fee displays. Navy or guard facilities could co-locate where lawful and agreed—this is not an existing security partnership.",
    foot: "Detailed design must respond to flood levels, ecology, accessibility, heat, maintenance and cargo demand.",
  },
  {
    icon: Radar,
    eyebrow: "Accountability",
    title: "Track the boat, not just the promise",
    text: "GPS tracks, cargo manifests, dock receipts and restoration spending could be reconciled into a public operating report. Access controls must protect commercial and security information.",
    foot: "Tracking is a safeguard, not a substitute for independent inspection or enforcement.",
  },
  {
    icon: Users,
    eyebrow: "Livelihoods",
    title: "Create decent work without exaggerating it",
    text: "Private operators and facilities would hire entry-level mining workers through transparent local agreements. Training, pay, SSNIT where applicable, safety and retention would be checked against real alternatives.",
    foot: "The model’s jobs are limited. Education, licensing and other livelihoods remain essential.",
  },
];

const CARGO_RULES = [
  { icon: Boxes, title: "Priority cargo", text: "Cocoa, food and other lawful, low-risk goods with demonstrated demand." },
  { icon: PackageX, title: "Excluded cargo", text: "Mining equipment, hazardous materials and cargo linked to illegal activity." },
  { icon: FileCheck2, title: "Manifest for every trip", text: "Origin, destination, owner, weight and fee recorded before departure." },
  { icon: LifeBuoy, title: "No departure without safety", text: "Approved load, life jackets, competent crew, communications and rescue readiness." },
];

export default function ModelPage() {
  return (
    <main>
      <section className="bg-forest text-white">
        <div className="container-shell grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="eyebrow m-0 text-leaf"><ShipWheel size={14} /> The proposed model</p>
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">A cargo corridor with a river account.</h1>
            <p className="mb-0 mt-6 max-w-xl text-[15px] leading-8 text-white/60">Move useful goods. Track every vessel. Publish the river’s share. Test whether the system can protect more value than it consumes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/economics" className="btn-light">Inspect the economics <ArrowRight size={16} /></Link>
              <Link href="/voices" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">Challenge the design</Link>
            </div>
          </div>
          <div className="relative h-[390px] overflow-hidden rounded-[20px_80px_20px_20px] sm:h-[450px]">
            <Image src="/images/ankobra-cargo-concept.jpg" alt="Illustrative concept of a tracked cargo vessel on the Ankobra" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-x-5 bottom-5 rounded-lg bg-[#0b2d32]/85 p-4 backdrop-blur-md">
              <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-leaf">Concept image</p>
              <p className="mb-0 mt-1 text-xs leading-5 text-white/65">A vision to test—not a photograph of an existing Blue Corridor vessel or dock.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> One system, four linked parts <span className="h-px w-8 bg-clay" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">The value loop must close.</h2>
            <p className="mb-0 mt-5 text-sm leading-7 text-ink/55">A boat without cargo is a cost. A fee without published accounts is a risk. Restoration without maintenance is a photo opportunity.</p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {[
              { icon: Store, title: "1 · Aggregate", text: "Cooperatives and food traders bring lawful cargo to a scheduled dock." },
              { icon: Ship, title: "2 · Move", text: "A private licensed operator carries a documented load on an assessed route and pays its crew." },
              { icon: ClipboardCheck, title: "3 · Account", text: "Fees, operating costs and incidents are recorded and independently checked." },
              { icon: Sprout, title: "4 · Restore", text: "Published allocations support agreed clearing, reclamation and community priorities." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-xl border border-black/10 bg-white p-6">
                  <Icon size={23} className="text-forest" />
                  <h3 className="mb-0 mt-6 text-base font-extrabold">{item.title}</h3>
                  <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{item.text}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-7 flex items-start gap-3 rounded-xl border border-gold/35 bg-gold/10 p-5">
            <CircleAlert size={18} className="mt-0.5 shrink-0 text-[#8a6721]" />
            <p className="m-0 text-xs leading-6 text-ink/65"><strong>The critical test:</strong> the service must be useful enough for cargo owners to pay for, while leaving enough revenue for safety, maintenance, protection and restoration. The present model does not yet demonstrate this.</p>
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Who does what</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">The corridor should not become the boss of everything.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">The revised model separates private employment, public regulation, community oversight and lawful enforcement. That separation reduces conflicts of interest and makes each actor answerable for a defined job.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {DELIVERY_MODEL.map((item) => (
                <article key={item.actor} className="rounded-xl border border-black/10 bg-white p-6">
                  <Landmark size={20} className="text-forest" />
                  <h3 className="mb-0 mt-5 text-base font-extrabold">{item.actor}</h3>
                  <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{item.role}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { title: "CREMA-informed, not assumed", text: "Assess whether a Community Resource Management Area approach can inform local rules and benefit sharing. Do not claim CREMA status or legal authority before approval." },
              { title: "Public fee boards", text: "Publish dock fees, balances and maintenance spending at each dock in accessible language, with an independent check and a route for questions." },
              { title: "Worker and community seats", text: "Chiefs, women, youth, fishers, farmers and worker representatives need defined seats and safeguards against elite capture—not only an invitation to a meeting." },
            ].map((item) => (
              <article key={item.title} className="rounded-xl bg-white/70 p-6">
                <h3 className="mb-0 text-sm font-extrabold">{item.title}</h3>
                <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Design choices to interrogate</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Specific enough to question.</h2>
          </div>
          <div className="mt-11 grid gap-5 md:grid-cols-2">
            {DESIGN_PARTS.map((part) => {
              const Icon = part.icon;
              return (
                <article key={part.title} className="flex flex-col rounded-xl border border-black/10 bg-cream p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full bg-white text-forest"><Icon size={22} /></span>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-clay">{part.eyebrow}</span>
                  </div>
                  <h3 className="mb-0 mt-7 text-xl font-extrabold tracking-[-0.025em]">{part.title}</h3>
                  <p className="mb-0 mt-4 text-[13px] leading-7 text-ink/60">{part.text}</p>
                  <p className="mb-0 mt-6 border-t border-black/10 pt-5 text-[11px] leading-6 text-ink/45">{part.foot}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Cargo integrity</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">No grey cargo. No blind trips.</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">The corridor must not become a new logistics route for the activity it claims to reduce. Cargo acceptance and vessel tracking need enforceable rules from day one.</p>
            <Link href="/research" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-forest no-underline">See the legal and safety research <ArrowRight size={15} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {CARGO_RULES.map((rule) => {
              const Icon = rule.icon;
              return (
                <article key={rule.title} className="rounded-xl bg-white p-6">
                  <Icon size={21} className="text-forest" />
                  <h3 className="mb-0 mt-5 text-base font-extrabold">{rule.title}</h3>
                  <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{rule.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="relative h-[400px] overflow-hidden rounded-[20px_80px_20px_20px]">
              <Image src="/images/modern-dock-hub.jpg" alt="Concept visualisation of a modern shaded modular river dock and logistics hub" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-5 right-5 rounded-xl bg-white p-5 card-shadow sm:left-auto sm:right-7 sm:max-w-xs">
              <p className="eyebrow m-0 text-clay">Modern infrastructure concept</p>
              <p className="mb-0 mt-2 text-xs leading-6 text-ink/60">Modular, shaded and locally maintainable—not a glass showcase dropped beside the river.</p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Supporting ideas, not hidden assumptions</p>
            <h2 className="display-title mb-0 mt-5 text-4xl leading-[1.05] sm:text-5xl">Processing is a trial. Tourism can wait.</h2>
            <p className="mb-0 mt-6 text-sm leading-8 text-ink/60">Cocoa processing and mercury-free gold processing are separate research questions. The cocoa workstream will assess existing capacity and whether up to about three points—or one new facility—could be viable. Neither concept is proven or needed to justify the cargo corridor.</p>
            <Link href="/transition" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest no-underline">See the workforce and processing tests <ArrowRight size={15} /></Link>
            <div className="mt-7 space-y-4">
              {[
                [Recycle, "Test the whole system", "Recovery rate, worker exposure, tailings, energy, cost and safe waste handling."],
                [Gavel, "Secure permission first", "Technical, environmental and mining approvals before any trial with ore."],
                [BadgeCheck, "Publish the stop rule", "If exposure, waste or economics fail review, the processing concept stops."],
              ].map(([Icon, title, text]) => {
                const ItemIcon = Icon as typeof Recycle;
                return (
                  <div key={title as string} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sand text-forest"><ItemIcon size={17} /></span>
                    <div>
                      <h3 className="m-0 text-sm font-extrabold">{title as string}</h3>
                      <p className="mb-0 mt-1 text-xs leading-6 text-ink/50">{text as string}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-clay py-14 text-white">
        <div className="container-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow m-0 text-white/70">A proposal earns trust by surviving scrutiny</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">What is the weakest part of this model?</h2>
          </div>
          <Link href="/voices" className="btn-light shrink-0">Tell us what to test <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
