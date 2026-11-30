import { useMemo, useState } from 'react';
import type { ChangeEvent } from 'react';
import { IllustrativeBadge } from '@/components/Badges';
import { PageHeader } from '@/components/PageHeader';
import { segments } from '@/lib/data';
import {
  DEFAULT_WEIGHTS,
  findBestRoute,
  passesHardFilters,
  rankSegments,
  runSensitivity,
  scoreContributions,
  type RouteResult,
  type SensitivityResult,
  type WeightKey,
  type Weights,
} from '@/lib/scoring';
import type { Segment } from '@/types';

const weightControls: { key: WeightKey; label: string; positive: boolean }[] = [
  { key: 'w1', label: 'Cargo value', positive: true },
  { key: 'w2', label: 'Depth reliability', positive: true },
  { key: 'w3', label: 'Road weakness', positive: true },
  { key: 'w4', label: 'Mining pressure', positive: true },
  { key: 'w5', label: 'Security linkage', positive: true },
  { key: 'w6', label: 'Habitat sensitivity', positive: false },
  { key: 'w7', label: 'Clearing cost', positive: false },
];

const riverGroups: Segment['river_group'][] = [
  'Candidate River A',
  'Candidate River B',
  'Candidate River C',
];

function percent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function Schematic({ route, minMonths }: { route: RouteResult | null; minMonths: number }) {
  const routeSegments = new Set(route?.segmentIds ?? []);
  const routeNodes = new Set(route?.nodes ?? []);
  const groupRows = riverGroups.map((group) => {
    const groupSegments = segments
      .filter((segment) => segment.river_group === group)
      .sort((a, b) => a.from_dock.localeCompare(b.from_dock));
    const docks = Array.from(
      new Set(groupSegments.flatMap((segment) => [segment.from_dock, segment.to_dock])),
    ).sort();
    return { group, groupSegments, docks };
  });

  return (
    <div className="illustrative-panel p-3">
      <svg
        viewBox="0 0 760 250"
        className="w-full"
        role="img"
        aria-labelledby="schematic-title schematic-desc"
      >
        <title id="schematic-title">Schematic chain of illustrative river segments and docks</title>
        <desc id="schematic-desc">
          Three labelled chains of segments. Circles are docks and lines are segments. Highlighted
          lines show the current best route. This is not a map.
        </desc>
        {groupRows.map(({ group, groupSegments, docks }, rowIndex) => {
          const y = 45 + rowIndex * 75;
          const xForDock = (dock: string) => 95 + docks.indexOf(dock) * 145;
          return (
            <g key={group}>
              <text x="8" y={y + 4} className="fill-current text-xs font-semibold text-ink">
                {group}
              </text>
              {groupSegments.map((segment) => {
                const x1 = xForDock(segment.from_dock);
                const x2 = xForDock(segment.to_dock);
                const excluded = !passesHardFilters(segment, minMonths);
                const highlighted = routeSegments.has(segment.id);
                const colourClass = highlighted
                  ? 'text-teal'
                  : excluded
                    ? 'text-accent'
                    : 'text-muted';
                return (
                  <g key={segment.id} className={colourClass}>
                    <line
                      x1={x1}
                      y1={y}
                      x2={x2}
                      y2={y}
                      stroke="currentColor"
                      strokeWidth={highlighted ? 6 : 3}
                      strokeDasharray={excluded ? '7 6' : undefined}
                      strokeLinecap="round"
                    />
                    <text
                      x={(x1 + x2) / 2}
                      y={y - 10}
                      textAnchor="middle"
                      className="fill-current text-[10px]"
                    >
                      {segment.label.split(':')[0]}
                    </text>
                  </g>
                );
              })}
              {docks.map((dock) => (
                <g key={dock} className={routeNodes.has(dock) ? 'text-teal' : 'text-muted'}>
                  <circle
                    cx={xForDock(dock)}
                    cy={y}
                    r={routeNodes.has(dock) ? 8 : 6}
                    fill="rgb(var(--surface))"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <text
                    x={xForDock(dock)}
                    y={y + 22}
                    textAnchor="middle"
                    className="fill-current text-[10px] font-semibold"
                  >
                    {dock}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ContributionBars({ segment, weights }: { segment: Segment; weights: Weights }) {
  const contributions = scoreContributions(segment, weights);
  const totalAbsolute =
    contributions.reduce((sum, contribution) => sum + Math.abs(contribution.value), 0) || 1;

  return (
    <details>
      <summary className="cursor-pointer text-xs font-medium text-teal">Show contributions</summary>
      <div
        className="mt-2 flex h-3 overflow-hidden rounded-full border border-line"
        aria-hidden="true"
      >
        {contributions.map((contribution) => (
          <div
            key={contribution.key}
            className={contribution.positive ? 'bg-teal' : 'bg-accent'}
            style={{ width: `${(Math.abs(contribution.value) / totalAbsolute) * 100}%` }}
            title={`${contribution.label}: ${contribution.value.toFixed(3)}`}
          />
        ))}
      </div>
      <ul className="mt-2 grid gap-1 text-[11px] text-muted sm:grid-cols-2">
        {contributions.map((contribution) => (
          <li key={contribution.key}>
            {contribution.label}: {contribution.value >= 0 ? '+' : ''}
            {contribution.value.toFixed(3)}
          </li>
        ))}
      </ul>
    </details>
  );
}

function WeightSlider({
  weightKey,
  label,
  value,
  positive,
  onChange,
}: {
  weightKey: WeightKey;
  label: string;
  value: number;
  positive: boolean;
  onChange: (key: WeightKey, value: number) => void;
}) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(weightKey, Number(event.target.value));
  };
  return (
    <label className="block rounded-lg border border-line bg-surface p-3">
      <span className="flex items-center justify-between gap-2 text-xs font-semibold text-ink">
        <span>
          {weightKey} {label} {positive ? '(+)' : '(−)'}
        </span>
        <span className="text-muted">{value.toFixed(2)}</span>
      </span>
      <input
        className="mt-2 w-full accent-river"
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={value}
        onChange={handleChange}
        aria-label={`${weightKey} ${label}`}
      />
    </label>
  );
}

function SensitivityPanel({ result }: { result: SensitivityResult }) {
  const topCount = result.baselineTopSegmentId
    ? (result.segmentTopCounts[result.baselineTopSegmentId] ?? 0)
    : 0;
  const routeCount = result.baselineRouteKey
    ? (result.routeCounts[result.baselineRouteKey] ?? 0)
    : 0;

  return (
    <section className="card mt-6" aria-live="polite">
      <h2 className="text-lg font-semibold text-ink">Sensitivity result</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        {result.trials} seeded trials perturbed every weight by ±20%. Same inputs always produce the
        same result.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-line p-3">
          <p className="text-xs text-muted">Top segment stayed top</p>
          <p className="mt-1 text-xl font-bold text-river">
            {result.baselineTopSegmentId ?? 'None'} · {topCount}/{result.trials} (
            {percent(topCount / result.trials)})
          </p>
        </div>
        <div className="rounded-lg border border-line p-3">
          <p className="text-xs text-muted">Route stayed best</p>
          <p className="mt-1 text-xl font-bold text-river">
            {result.baselineRouteKey ?? 'No route'} · {routeCount}/{result.trials} (
            {percent(routeCount / result.trials)})
          </p>
        </div>
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="table-basic min-w-[420px]">
          <caption className="sr-only">How often each segment was top-ranked</caption>
          <thead>
            <tr>
              <th scope="col">Segment</th>
              <th scope="col">Top-ranked trials</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(result.segmentTopCounts).map(([id, count]) => (
              <tr key={id}>
                <th scope="row" className="font-medium text-ink">
                  {id}
                </th>
                <td>
                  {count}/{result.trials} ({percent(count / result.trials)})
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Explorer() {
  const [weights, setWeights] = useState<Weights>({ ...DEFAULT_WEIGHTS });
  const [minMonths, setMinMonths] = useState(8);
  const [drySeasonMultiplier, setDrySeasonMultiplier] = useState(1);
  const [startDock, setStartDock] = useState('A0');
  const [endDock, setEndDock] = useState('A4');
  const [sensitivity, setSensitivity] = useState<SensitivityResult | null>(null);

  const docks = useMemo(
    () =>
      Array.from(
        new Set(segments.flatMap((segment) => [segment.from_dock, segment.to_dock])),
      ).sort(),
    [],
  );
  const ranking = useMemo(() => rankSegments(segments, weights, minMonths), [weights, minMonths]);
  const route = useMemo(
    () => findBestRoute(segments, startDock, endDock, minMonths, drySeasonMultiplier),
    [startDock, endDock, minMonths, drySeasonMultiplier],
  );

  const handleWeightChange = (key: WeightKey, value: number) => {
    setWeights((current) => ({ ...current, [key]: value }));
    setSensitivity(null);
  };

  const resetControls = () => {
    setWeights({ ...DEFAULT_WEIGHTS });
    setMinMonths(8);
    setDrySeasonMultiplier(1);
    setStartDock('A0');
    setEndDock('A4');
    setSensitivity(null);
  };

  const runSensitivityCheck = () => {
    setSensitivity(
      runSensitivity({
        segments,
        weights,
        minMonths,
        drySeasonMultiplier,
        startDock,
        endDock,
        trials: 200,
        seed: 20261130,
      }),
    );
  };

  return (
    <>
      <PageHeader
        eyebrow="Corridor Explorer"
        title="Test the site-selection method"
        description="A schematic, interactive version of the proposed scoring and routing method. All segment values are invented for demonstration only."
      >
        <div className="mt-5 max-w-4xl rounded-xl border-2 border-dashed border-accent/60 bg-accent-soft/50 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <IllustrativeBadge />
            <strong className="text-sm text-accent">Schematic only — not a geographic map.</strong>
          </div>
          <p className="mt-2 text-sm leading-6 text-ink">
            Illustrative model. Real data requires the Phase 0 survey. If no river is navigable
            enough, the correct result is to stop or redirect, not force a corridor.
          </p>
        </div>
      </PageHeader>

      <section aria-labelledby="controls-heading" className="card mb-6">
        <h2 id="controls-heading" className="text-lg font-semibold text-ink">
          Model controls
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="field-label">Minimum navigable months: {minMonths}</span>
            <input
              className="w-full accent-river"
              type="range"
              min="0"
              max="12"
              step="1"
              value={minMonths}
              onChange={(event) => {
                setMinMonths(Number(event.target.value));
                setSensitivity(null);
              }}
            />
          </label>
          <label className="block">
            <span className="field-label">
              Dry-season hazard multiplier: {drySeasonMultiplier.toFixed(1)}
            </span>
            <input
              className="w-full accent-river"
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={drySeasonMultiplier}
              onChange={(event) => {
                setDrySeasonMultiplier(Number(event.target.value));
                setSensitivity(null);
              }}
            />
          </label>
          <label className="block">
            <span className="field-label">Start dock</span>
            <select
              className="field-control"
              value={startDock}
              onChange={(event) => {
                setStartDock(event.target.value);
                setSensitivity(null);
              }}
            >
              {docks.map((dock) => (
                <option key={dock} value={dock}>
                  {dock}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="field-label">End dock</span>
            <select
              className="field-control"
              value={endDock}
              onChange={(event) => {
                setEndDock(event.target.value);
                setSensitivity(null);
              }}
            >
              {docks.map((dock) => (
                <option key={dock} value={dock}>
                  {dock}
                </option>
              ))}
            </select>
          </label>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-ink">
            Weights are set by an expert panel in the real project
          </legend>
          <p className="mb-3 mt-1 text-xs text-muted">
            Score = positive factors − habitat sensitivity − clearing cost. Weights are normalised
            to sum to one.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {weightControls.map((control) => (
              <WeightSlider
                key={control.key}
                weightKey={control.key}
                label={control.label}
                positive={control.positive}
                value={weights[control.key]}
                onChange={handleWeightChange}
              />
            ))}
          </div>
        </fieldset>

        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={runSensitivityCheck}>
            Run 200-trial sensitivity check
          </button>
          <button type="button" className="btn-secondary" onClick={resetControls}>
            Reset controls
          </button>
        </div>
      </section>

      <section aria-labelledby="schematic-heading" className="card mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="schematic-heading" className="text-lg font-semibold text-ink">
            Segment chain schematic
          </h2>
          <IllustrativeBadge />
        </div>
        <p className="mt-2 text-sm text-muted">
          Circles are docks, lines are segments. Dashed amber segments fail the current hard
          filters. Teal shows the best dock-to-dock route.
        </p>
        <div className="mt-4">
          <Schematic route={route} minMonths={minMonths} />
        </div>
      </section>

      <section aria-labelledby="results-heading" className="mb-6 grid gap-5 lg:grid-cols-2">
        <div className="card">
          <h2 id="results-heading" className="text-lg font-semibold text-ink">
            Top-ranked segment
          </h2>
          {ranking[0] ? (
            <>
              <p className="mt-2 text-2xl font-bold text-river">{ranking[0].segment.label}</p>
              <p className="mt-1 text-sm text-muted">Score {ranking[0].score.toFixed(3)}</p>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted">No segment passes the current hard filters.</p>
          )}
          <p className="mt-3 text-xs text-muted">
            {ranking.length} of {segments.length} segments eligible.
          </p>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-ink">Best dock-to-dock route</h2>
          {route ? (
            <>
              <p className="mt-2 text-2xl font-bold text-river">{route.nodes.join(' → ')}</p>
              <p className="mt-1 text-sm text-muted">
                Cost {route.cost.toFixed(2)} hours-equivalent · via {route.segmentIds.join(', ')}
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted">No route exists under the current filters.</p>
          )}
          <p className="mt-3 text-xs text-muted">
            If no route exists, stop or redirect. Do not force a corridor.
          </p>
        </div>
      </section>

      <section aria-labelledby="ranking-heading" className="card overflow-x-auto">
        <h2 id="ranking-heading" className="mb-1 text-lg font-semibold text-ink">
          Segment scores and contributions
        </h2>
        <p className="mb-4 text-xs text-muted">
          Eligible segments only. Bars show weighted contributions; amber contributions are
          penalties.
        </p>
        <table className="table-basic min-w-[720px]">
          <caption className="sr-only">Illustrative segment ranking with contribution bars</caption>
          <thead>
            <tr>
              <th scope="col">Segment</th>
              <th scope="col">Score</th>
              <th scope="col">Contributions</th>
            </tr>
          </thead>
          <tbody>
            {ranking.map(({ segment, score }) => (
              <tr key={segment.id}>
                <th scope="row" className="font-medium text-ink">
                  {segment.label}
                </th>
                <td>{score.toFixed(3)}</td>
                <td>
                  <ContributionBars segment={segment} weights={weights} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {ranking.length === 0 ? (
          <p className="py-4 text-sm text-muted">No eligible segments to rank.</p>
        ) : null}
      </section>

      {sensitivity ? <SensitivityPanel result={sensitivity} /> : null}

      <p className="mt-8 text-xs leading-6 text-muted">
        <IllustrativeBadge className="mr-2" />
        Candidate River A, B and C are invented labels. No coordinates, GeoJSON or real river
        geometry are claimed.
      </p>
    </>
  );
}
