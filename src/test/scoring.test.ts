import { describe, expect, it } from 'vitest';
import {
  DEFAULT_WEIGHTS,
  buildGraph,
  dijkstra,
  filterSegments,
  findBestRoute,
  normaliseWeights,
  rankSegments,
  runSensitivity,
  scoreSegment,
  type Weights,
} from '@/lib/scoring';
import type { Segment } from '@/types';

function makeSegment(
  overrides: Partial<Segment> & Pick<Segment, 'id' | 'from_dock' | 'to_dock'>,
): Segment {
  return {
    label: overrides.id,
    river_group: 'Candidate River A',
    depth_reliability: 0.5,
    cargo_value: 0.5,
    road_weakness: 0.5,
    mining_pressure: 0.5,
    security_linkage: 0.5,
    habitat_sensitivity: 0.5,
    clearing_cost: 0.5,
    legal_access: true,
    impassable_barrier: false,
    months_navigable: 12,
    travel_time: 1,
    hazard_penalty: 0,
    illustrative: true,
    ...overrides,
  };
}

describe('hard filters', () => {
  const segments = [
    makeSegment({ id: 'ok', from_dock: 'D0', to_dock: 'D1', months_navigable: 10 }),
    makeSegment({ id: 'illegal', from_dock: 'D1', to_dock: 'D2', legal_access: false }),
    makeSegment({ id: 'barrier', from_dock: 'D2', to_dock: 'D3', impassable_barrier: true }),
    makeSegment({ id: 'seasonal', from_dock: 'D3', to_dock: 'D4', months_navigable: 7 }),
  ];

  it('excludes illegal, impassable and insufficiently navigable segments', () => {
    expect(filterSegments(segments, 8).map((segment) => segment.id)).toEqual(['ok']);
  });

  it('lets the minimum navigable months adjust the exclusion', () => {
    expect(filterSegments(segments, 7).map((segment) => segment.id)).toEqual(['ok', 'seasonal']);
  });
});

describe('scoring', () => {
  it('normalises weights to one and preserves ratios', () => {
    const normalised = normaliseWeights({
      w1: 2,
      w2: 1,
      w3: 0,
      w4: 0,
      w5: 0,
      w6: 0,
      w7: 0,
    });
    expect(normalised.w1).toBeCloseTo(2 / 3);
    expect(normalised.w2).toBeCloseTo(1 / 3);
    const total = Object.values(normalised).reduce((sum, value) => sum + value, 0);
    expect(total).toBeCloseTo(1);
  });

  it('applies the weighted sum with negative habitat and clearing terms', () => {
    const weights: Weights = {
      w1: 0.4,
      w2: 0.2,
      w3: 0.1,
      w4: 0.1,
      w5: 0.1,
      w6: 0.05,
      w7: 0.05,
    };
    const segment = makeSegment({
      id: 'score',
      from_dock: 'D0',
      to_dock: 'D1',
      cargo_value: 1,
      depth_reliability: 0.8,
      road_weakness: 0.6,
      mining_pressure: 0.4,
      security_linkage: 0.2,
      habitat_sensitivity: 0.9,
      clearing_cost: 0.7,
    });
    const expected =
      0.4 * 1 + 0.2 * 0.8 + 0.1 * 0.6 + 0.1 * 0.4 + 0.1 * 0.2 - 0.05 * 0.9 - 0.05 * 0.7;
    expect(scoreSegment(segment, weights)).toBeCloseTo(expected);
  });

  it('ranks eligible segments deterministically with id tie-break', () => {
    const segments = [
      makeSegment({ id: 'b', from_dock: 'D0', to_dock: 'D1', cargo_value: 0.9 }),
      makeSegment({ id: 'a', from_dock: 'D1', to_dock: 'D2', cargo_value: 0.9 }),
      makeSegment({ id: 'excluded', from_dock: 'D2', to_dock: 'D3', legal_access: false }),
    ];
    expect(
      rankSegments(segments, { ...DEFAULT_WEIGHTS, w1: 1 }, 8).map((item) => item.segment.id),
    ).toEqual(['a', 'b']);
  });
});

describe('routing', () => {
  const segments = [
    makeSegment({
      id: 'direct',
      from_dock: 'D0',
      to_dock: 'D2',
      travel_time: 6,
      hazard_penalty: 0.5,
    }),
    makeSegment({
      id: 'via-1',
      from_dock: 'D0',
      to_dock: 'D1',
      travel_time: 2,
      hazard_penalty: 0.1,
    }),
    makeSegment({
      id: 'via-2',
      from_dock: 'D1',
      to_dock: 'D2',
      travel_time: 2,
      hazard_penalty: 0.1,
    }),
  ];

  it('chooses the lowest-cost dock-to-dock route', () => {
    const route = dijkstra(buildGraph(segments, 8), 'D0', 'D2', 1);
    expect(route?.nodes).toEqual(['D0', 'D1', 'D2']);
    expect(route?.segmentIds).toEqual(['via-1', 'via-2']);
    expect(route?.cost).toBeCloseTo(4.2);
  });

  it('increases edge cost with the dry season multiplier', () => {
    const low = dijkstra(buildGraph(segments, 8), 'D0', 'D2', 0);
    const high = dijkstra(buildGraph(segments, 8), 'D0', 'D2', 4);
    expect(low?.cost).toBeLessThan(high?.cost ?? 0);
  });

  it('returns null when no route is eligible', () => {
    const blocked = [
      makeSegment({ id: 'blocked', from_dock: 'D0', to_dock: 'D1', legal_access: false }),
    ];
    expect(findBestRoute(blocked, 'D0', 'D1', 8, 1)).toBeNull();
  });
});

describe('sensitivity', () => {
  it('is deterministic with a seeded RNG and reports every trial', () => {
    const segments = [
      makeSegment({ id: 'a1', from_dock: 'A0', to_dock: 'A1', cargo_value: 0.9 }),
      makeSegment({ id: 'a2', from_dock: 'A1', to_dock: 'A2', cargo_value: 0.8 }),
      makeSegment({ id: 'a3', from_dock: 'A2', to_dock: 'A3', cargo_value: 0.7 }),
    ];
    const input = {
      segments,
      weights: DEFAULT_WEIGHTS,
      minMonths: 8,
      drySeasonMultiplier: 1,
      startDock: 'A0',
      endDock: 'A3',
      trials: 50,
      seed: 12345,
    };

    const first = runSensitivity(input);
    const second = runSensitivity(input);
    expect(first).toEqual(second);
    expect(Object.values(first.segmentTopCounts).reduce((sum, count) => sum + count, 0)).toBe(50);
    expect(first.baselineTopSegmentId).toBe('a1');
    expect(first.routeCounts[first.baselineRouteKey ?? '']).toBe(50);
  });
});
