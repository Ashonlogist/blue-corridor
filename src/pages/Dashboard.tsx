import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import type { ChangeEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { IllustrativeBadge } from '@/components/Badges';
import { ClaimMeta } from '@/components/ClaimMeta';
import { Drawer } from '@/components/Drawer';
import { PageHeader } from '@/components/PageHeader';
import { getConflictIndicators, getSource, indicators } from '@/lib/data';
import type { Indicator } from '@/types';

const TurbidityChart = lazy(() =>
  import('@/components/charts/DashboardCharts').then((module) => ({
    default: module.TurbidityChart,
  })),
);
const LandLossChart = lazy(() =>
  import('@/components/charts/DashboardCharts').then((module) => ({
    default: module.LandLossChart,
  })),
);
const ExcavatorsChart = lazy(() =>
  import('@/components/charts/DashboardCharts').then((module) => ({
    default: module.ExcavatorsChart,
  })),
);

function ChartFallback() {
  return <div className="h-64 rounded-xl bg-surface/70" aria-hidden="true" />;
}

function ChartSources({ ids }: { ids: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-3 border-t border-line pt-3 text-xs text-muted">
      {ids.map((id) => {
        const source = getSource(id);
        if (!source) return null;
        return (
          <div key={id} className="flex flex-wrap items-center gap-2">
            <span>{source.publisher}:</span>
            <ClaimMeta
              source={source}
              status={source.verification_status}
              sourceLabel="View source"
            />
          </div>
        );
      })}
    </div>
  );
}

function ChartCard({
  title,
  description,
  sourceIds,
  note,
  children,
}: {
  title: string;
  description: string;
  sourceIds: string[];
  note: string;
  children: ReactNode;
}) {
  return (
    <section className="card">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <p className="mt-1 text-sm text-muted">{description}</p>
      <div className="mt-4">
        <Suspense fallback={<ChartFallback />}>{children}</Suspense>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">{note}</p>
      <ChartSources ids={sourceIds} />
    </section>
  );
}

function IndicatorCard({ indicator }: { indicator: Indicator }) {
  const source = getSource(indicator.source_id);
  if (!source) return null;

  return (
    <article className="card flex h-full flex-col">
      <p className="eyebrow">{indicator.type.split('_').join(' ')}</p>
      <h2 className="mt-2 text-base font-semibold text-ink">{indicator.title}</h2>
      <p className="mt-3 text-xl font-bold leading-snug text-river">{indicator.value_text}</p>
      <p className="mt-2 text-xs text-muted">
        River: {indicator.river} · Date: {indicator.date}
      </p>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted">{indicator.note}</p>
      <ClaimMeta source={source} status={indicator.verification_status} date={indicator.date} />
    </article>
  );
}

export default function Dashboard() {
  const [river, setRiver] = useState('all');
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const rivers = useMemo(
    () => Array.from(new Set(indicators.map((item) => item.river))).sort(),
    [],
  );
  const types = useMemo(() => Array.from(new Set(indicators.map((item) => item.type))).sort(), []);
  const conflictGroups = useMemo(
    () =>
      Array.from(
        new Set(
          indicators
            .map((item) => item.conflict_group)
            .filter((group): group is string => group !== null),
        ),
      ),
    [],
  );

  const filtered = useMemo(
    () =>
      indicators.filter(
        (item) =>
          (river === 'all' || item.river === river) &&
          (type === 'all' || item.type === type) &&
          (status === 'all' || item.verification_status === status),
      ),
    [river, type, status],
  );

  const handleRiver = (event: ChangeEvent<HTMLSelectElement>) => setRiver(event.target.value);
  const handleType = (event: ChangeEvent<HTMLSelectElement>) => setType(event.target.value);
  const handleStatus = (event: ChangeEvent<HTMLSelectElement>) => setStatus(event.target.value);

  return (
    <>
      <PageHeader
        eyebrow="River Dashboard"
        title="Evidence, with its limits shown"
        description="Every figure below comes from the curated source ledger. Conflicting numbers are shown side by side; none are silently averaged or chosen."
      >
        <button type="button" className="btn-secondary mt-5" onClick={() => setDrawerOpen(true)}>
          Data and methods
        </button>
      </PageHeader>

      <Drawer open={drawerOpen} onClose={closeDrawer} title="Data and methods">
        <div className="prose-compact">
          <p>
            These are curated readings from public sources, not a monitoring programme. A press
            report is not a repeatable measurement, and a needs-verification badge means the
            original source still requires checking.
          </p>
          <h2>Limits by measure</h2>
          <ul>
            <li>Turbidity values are ranges or peaks, not a continuous time series.</li>
            <li>
              Land-loss figures use different units and reporting scopes; conflicts stay visible.
            </li>
            <li>
              Excavator counts are a range across reports because no single count is reliable here.
            </li>
            <li>National security figures do not imply local deployment on the Ankobra.</li>
          </ul>
          <h2>Indicator notes</h2>
          {indicators.map((item) => (
            <div key={item.id} className="mb-4 border-b border-line pb-3">
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
      </Drawer>

      <section aria-labelledby="filters-heading" className="card mb-8">
        <h2 id="filters-heading" className="text-sm font-semibold text-ink">
          Filter indicators
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="field-label">River or area</span>
            <select className="field-control" value={river} onChange={handleRiver}>
              <option value="all">All rivers and areas</option>
              {rivers.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="field-label">Indicator type</span>
            <select className="field-control" value={type} onChange={handleType}>
              <option value="all">All types</option>
              {types.map((item) => (
                <option key={item} value={item}>
                  {item.split('_').join(' ')}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="field-label">Verification status</span>
            <select className="field-control" value={status} onChange={handleStatus}>
              <option value="all">All statuses</option>
              <option value="verified">Verified</option>
              <option value="needs_verification">Needs verification</option>
            </select>
          </label>
        </div>
        <p className="mt-3 text-xs text-muted" aria-live="polite">
          Showing {filtered.length} of {indicators.length} indicators.
        </p>
      </section>

      <section aria-labelledby="indicators-heading" className="mb-12">
        <h2 id="indicators-heading" className="mb-4 text-xl font-semibold text-ink">
          Indicator cards
        </h2>
        {filtered.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <IndicatorCard key={item.id} indicator={item} />
            ))}
          </div>
        ) : (
          <p className="card text-sm text-muted">
            No indicators match these filters. Try another combination.
          </p>
        )}
      </section>

      <section aria-labelledby="charts-heading" className="mb-12">
        <h2 id="charts-heading" className="mb-2 text-xl font-semibold text-ink">
          Sourced comparisons
        </h2>
        <p className="mb-5 max-w-3xl text-sm leading-6 text-muted">
          Charts restate the curated figures above. They are not new measurements.
        </p>
        <div className="grid gap-5 lg:grid-cols-2">
          <ChartCard
            title="Turbidity ranges"
            description="Ankobra range versus the Birim peak, in NTU."
            sourceIds={['s02-ankobra-turbidity', 's03-birim-turbidity']}
            note="The Ankobra upper figure is open-ended; the Birim value is a reported peak, not a basin average."
          >
            <TurbidityChart />
          </ChartCard>
          <ChartCard
            title="Land loss"
            description="Cocoa farms and forest reserves, in hectares."
            sourceIds={['s04-cocobod-cocoa-loss', 's06-forest-reserves']}
            note="A conflicting cocoa estimate of over 100,000 acres is shown below rather than converted or merged."
          >
            <LandLossChart />
          </ChartCard>
          <ChartCard
            title="Excavators tracked"
            description="A range across sources, never a single number."
            sourceIds={['s10-excavators-lower', 's11-excavators-upper']}
            note="Original source URLs were not supplied in the seed list; both records are marked needs verification."
          >
            <ExcavatorsChart />
          </ChartCard>
        </div>
      </section>

      <section aria-labelledby="conflicts-heading">
        <h2 id="conflicts-heading" className="mb-2 text-xl font-semibold text-ink">
          Conflicting figures, shown together
        </h2>
        <p className="mb-5 max-w-3xl text-sm leading-6 text-muted">
          These figures do not agree. The site keeps both visible with their original units and
          verification status.
        </p>
        <div className="grid gap-5 lg:grid-cols-2">
          {conflictGroups.map((group) => (
            <section key={group} className="card">
              <h3 className="text-base font-semibold capitalize text-ink">
                {group.split('_').join(' ')}
              </h3>
              <p className="mt-2 text-xs text-muted">
                Figures conflict. Do not choose one silently.
              </p>
              <div className="mt-4 space-y-4">
                {getConflictIndicators(group).map((item) => {
                  const source = getSource(item.source_id);
                  if (!source) return null;
                  return (
                    <div key={item.id} className="rounded-lg border border-line p-3">
                      <p className="font-semibold text-ink">{item.value_text}</p>
                      <p className="mt-1 text-xs text-muted">{item.note}</p>
                      <ClaimMeta
                        source={source}
                        status={item.verification_status}
                        sourceLabel="View source"
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </section>

      <p className="mt-10 flex items-start gap-2 text-xs text-muted">
        <IllustrativeBadge />
        <span>
          The Explorer contains illustrative model data. This Dashboard contains sourced figures
          only; no illustrative values appear here.
        </span>
      </p>
      <p className="mt-3 text-xs text-muted">
        Full source details are on the{' '}
        <Link className="font-medium text-teal underline" to="/sources">
          Sources and Methods
        </Link>{' '}
        page.
      </p>
    </>
  );
}
