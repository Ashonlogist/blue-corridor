import { Link } from 'react-router-dom';
import { ClaimMeta } from '@/components/ClaimMeta';
import { getSource, indicators } from '@/lib/data';

const keyFigureIds = ['i01-gold-share', 'i02-ankobra-turbidity', 'i04-cocoa-loss-cocobod'];

export default function Home() {
  const keyFigures = keyFigureIds
    .map((id) => indicators.find((indicator) => indicator.id === id))
    .filter((indicator): indicator is NonNullable<typeof indicator> => indicator !== undefined);

  return (
    <>
      <section className="border-b border-line pb-10">
        <p className="eyebrow">Ankobra Blue Corridor</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
          Make the river worth more alive than mined.
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Galamsey silts rivers with mercury and sediment, clears cocoa farms and forest, and often
          returns after crackdowns because legal income is scarce and cleared rivers are left
          unwatched. The Ankobra Blue Corridor is a proposed licensed, GPS-tracked route for cocoa,
          food and passengers, with shared docks and regulated fees funding guards, channel clearing
          and reclamation.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link className="btn-primary" to="/dashboard">
            Explore the dashboard
          </Link>
          <Link className="btn-secondary" to="/explorer">
            Corridor Explorer
          </Link>
          <Link className="btn-secondary" to="/voices#submit">
            Add your voice
          </Link>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-6 text-muted">
          This is a research and civic strategy proposal. Nothing here authorises a pilot or
          presents modelled values as measurements.
        </p>
      </section>

      <section aria-labelledby="key-figures-heading" className="py-10">
        <h2 id="key-figures-heading" className="text-xl font-semibold text-ink">
          Three sourced figures
        </h2>
        <p className="mt-2 text-sm text-muted">
          Each figure links to its source and shows its verification status.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {keyFigures.map((indicator) => {
            const source = getSource(indicator.source_id);
            if (!source) return null;
            return (
              <article key={indicator.id} className="card flex h-full flex-col">
                <p className="eyebrow">{indicator.title}</p>
                <p className="mt-3 text-2xl font-bold leading-snug text-river">
                  {indicator.value_text}
                </p>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{indicator.note}</p>
                <ClaimMeta
                  source={source}
                  status={indicator.verification_status}
                  date={indicator.date}
                />
              </article>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="approach-heading"
        className="grid gap-6 border-t border-line py-10 md:grid-cols-2"
      >
        <div>
          <h2 id="approach-heading" className="text-xl font-semibold text-ink">
            Why a corridor, and why Phase 0 first
          </h2>
          <p className="mt-3 leading-7 text-muted">
            A legal route can give boat operators, loaders, dock staff, guards and reclamation crews
            a stake in a river that stays usable. But a route is only justified if surveys,
            economics, law, livelihoods, engineering and mercury-free processing all pass explicit
            stop-or-redirect gates.
          </p>
          <Link className="btn-secondary mt-5" to="/phase0">
            See the nine Phase 0 packages
          </Link>
        </div>
        <div className="card">
          <h3 className="text-base font-semibold text-ink">What the site lets you check</h3>
          <ul className="mt-3 space-y-3 text-sm leading-6 text-muted">
            <li>See sourced indicators and conflicts on the River Dashboard.</li>
            <li>Test an illustrative site-selection model on the Corridor Explorer.</li>
            <li>Read the decision gates and open questions before any pilot.</li>
            <li>Add a private, moderated voice for community dialogue.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
