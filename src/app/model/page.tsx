import type { Metadata } from "next";
import { ConceptFigure } from "@/components/concept-figure";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CircleAlert,
  ClipboardCheck,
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
} from "lucide-react";
import { DELIVERY_MODEL } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "The corridor model",
  description: "The vessel, dock, staffing and revenue plans for carrying cocoa and food on Ghana’s Ankobra River.",
};

const DESIGN_PARTS = [
  {
    icon: Ship,
    eyebrow: "Vessel",
    title: "A standard cargo boat for Ghanaian builders",
    text: "Private operators would buy or lease vessels built to a common design. The engineering plan calls for comparing aluminium hulls and diesel or hybrid propulsion against seasonal depth, payload and local repair skills.",
    foot: "Before licensing: approve the drawings, test load and stability, and specify tracking, battery safety and maintenance checks.",
  },
  {
    icon: MapPinned,
    eyebrow: "Docks",
    title: "Shaded loading areas and accessible gangways",
    text: "The terminal design pairs a timber-and-aluminium structure with sheltered cargo space, accessible gangways and a public fee board. Sharing space with a Navy or guard facility would require a site agreement and legal approval.",
    foot: "Site selection takes account of flood levels, habitats, heat, maintenance access and cargo volumes.",
  },
  {
    icon: Radar,
    eyebrow: "Accountability",
    title: "Match each trip to its cargo and fees",
    text: "The reporting plan links each vessel’s GPS track to its manifest and dock receipts. Public accounts would show how much freight revenue went to river works.",
    foot: "Independent inspectors would check the records, with restricted access to commercial and security details.",
  },
  {
    icon: Users,
    eyebrow: "Livelihoods",
    title: "Set hiring and pay standards",
    text: "Private employers would recruit locally under published agreements and offer training for entry-level roles. The proposed standards cover pay, safety and SSNIT contributions where applicable.",
    foot: "Follow up with workers on earnings and job retention at six and twelve months.",
  },
];

const CARGO_RULES = [
  { icon: Boxes, title: "Priority cargo", text: "Cocoa, food and other lawful, low-risk goods with demonstrated demand." },
  { icon: PackageX, title: "Excluded cargo", text: "Mining equipment, hazardous materials and cargo linked to illegal activity." },
  { icon: FileCheck2, title: "Manifest for every trip", text: "Origin, destination, owner, weight and fee recorded before departure." },
  { icon: LifeBuoy, title: "Pre-departure checks", text: "Approved load, life jackets, competent crew, communications and rescue readiness." },
];

export default function ModelPage() {
  return (
    <main>
      <section className="bg-forest text-white">
        <div className="container-shell grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="eyebrow m-0 text-leaf"><ShipWheel size={14} /> The corridor model</p>
            <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">A cargo corridor with a river account.</h1>
            <p className="mb-0 mt-6 max-w-xl text-[15px] leading-8 text-white/60">The plan gives licensed operators responsibility for freight and crews, and gives river communities a role in deciding how the fees are spent.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/economics" className="btn-light">Explore costs and tariffs <ArrowRight size={16} /></Link>
              <Link href="/voices" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white no-underline hover:bg-white/10">Comment on the design</Link>
            </div>
          </div>
          <ConceptFigure
            src="/images/ankobra-cargo-concept.jpg"
            alt="Raised pilot bridge and exterior stair above the freighter’s enclosed lower deckhouse"
            subject="Proposed cargo vessel"
            caption="The raised wheelhouse gives the skipper a view over the forward cargo deck. An exterior stair connects the two levels."
            priority
          />
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> One system, four linked parts <span className="h-px w-8 bg-clay" /></p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Follow a shipment from dock to dock.</h2>
            <p className="mb-0 mt-5 text-sm leading-7 text-ink/55">The operating plan follows both the goods and the money, from a cooperative’s booking to the community’s share of a freight payment.</p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {[
              { icon: Store, title: "1 · Pool the cargo", text: "Pool growers’ produce and record the load at the departure dock." },
              { icon: Ship, title: "2 · Carry the load", text: "Assign the shipment to a licensed operator and crew on an approved route." },
              { icon: ClipboardCheck, title: "3 · Account", text: "Record fees, operating costs and incidents for independent review." },
              { icon: Sprout, title: "4 · Restore", text: "Apply the agreed shares to clearing, reclamation and community priorities." },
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
            <p className="m-0 text-xs leading-6 text-ink/65"><strong>Setting the tariff:</strong> compare the price a trader pays by road with a river rate that covers crew, safety, upkeep and restoration.</p>
          </div>
        </div>
      </section>

      <section className="bg-sand/55 py-20 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Who does what</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Operators carry freight. Communities oversee fees.</h2>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">The model separates the people who collect freight payments from those who set the rules, inspect the service and review spending.</p>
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
              { title: "Community resource management", text: "Review Ghana’s Community Resource Management Area (CREMA) approach with communities to decide how to set local rules and share benefits." },
              { title: "Public fee boards", text: "Publish dock fees, balances and maintenance spending at each dock in accessible language, with an independent check and a route for questions." },
              { title: "Worker and community seats", text: "Reserve seats for chiefs, women, youth, fishers, farmers and workers. Publish how representatives are chosen and how residents can raise a grievance." },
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
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Vessel, dock and crew</p>
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">Design requirements.</h2>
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
            <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">What a vessel can carry.</h2>
            <p className="mb-0 mt-5 text-sm leading-8 text-ink/55">The proposed loading rules specify which goods a crew can accept, what to record and when a departure must be stopped.</p>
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
          <div className="order-2 lg:order-1">
            <ConceptFigure
              src="/images/modern-dock-hub.jpg"
              alt="Two-storey timber-screened terminal with a shaded quay and a gangway to the floating berth"
              subject="Proposed river terminal"
              caption="The upper gallery shades the loading area. A gangway links the fixed quay to a berth that floats with the river level."
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow m-0 text-forest"><span className="h-px w-8 bg-forest" /> Processing and future uses</p>
            <h2 className="display-title mb-0 mt-5 text-4xl leading-[1.05] sm:text-5xl">Where processing fits in.</h2>
            <p className="mb-0 mt-6 text-sm leading-8 text-ink/60">The cocoa study compares existing processing capacity with options for up to three processing points, including a single new facility where supply warrants it. Mercury-free gold processing has a separate trial and approval process. The freight plan gives cocoa and food priority over tourism.</p>
            <Link href="/transition" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest no-underline">See the workforce and processing tests <ArrowRight size={15} /></Link>
            <div className="mt-7 space-y-4">
              {[
                [Recycle, "Test the whole system", "Recovery rate, worker exposure, tailings, energy, cost and safe waste handling."],
                [Gavel, "Secure permission first", "Technical, environmental and mining approvals before any trial with ore."],
                [BadgeCheck, "Publish the stop rule", "Stop the trial if exposure, waste handling or cost falls outside the agreed limits."],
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
            <p className="eyebrow m-0 text-white/70">Community input</p>
            <h2 className="display-title mb-0 mt-4 text-3xl sm:text-4xl">What should the dock and vessel teams take into account?</h2>
          </div>
          <Link href="/voices" className="btn-light shrink-0">Tell us what to test <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
