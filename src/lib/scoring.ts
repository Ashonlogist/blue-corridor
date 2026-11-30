import type { Segment } from '@/types';

export interface Weights {
  w1: number;
  w2: number;
  w3: number;
  w4: number;
  w5: number;
  w6: number;
  w7: number;
}

export const DEFAULT_WEIGHTS: Weights = {
  w1: 0.25,
  w2: 0.22,
  w3: 0.15,
  w4: 0.16,
  w5: 0.12,
  w6: 0.06,
  w7: 0.04,
};

const WEIGHT_KEYS = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7'] as const;
export type WeightKey = (typeof WEIGHT_KEYS)[number];

export interface Contribution {
  key: string;
  label: string;
  value: number;
  positive: boolean;
}

export interface RankedSegment {
  segment: Segment;
  score: number;
}

export interface GraphEdge {
  to: string;
  segment: Segment;
}

export type RouteGraph = Map<string, GraphEdge[]>;

export interface RouteResult {
  nodes: string[];
  segmentIds: string[];
  cost: number;
}

export interface SensitivityInput {
  segments: Segment[];
  weights: Weights;
  minMonths: number;
  drySeasonMultiplier: number;
  startDock: string;
  endDock: string;
  trials?: number;
  seed?: number;
}

export interface SensitivityResult {
  trials: number;
  seed: number;
  baselineTopSegmentId: string | null;
  segmentTopCounts: Record<string, number>;
  baselineRouteKey: string | null;
  routeCounts: Record<string, number>;
  routeDetails: Record<string, { nodes: string[]; segmentIds: string[] }>;
}

function clampWeight(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function normaliseWeights(weights: Weights): Weights {
  const values = WEIGHT_KEYS.map((key) => Math.max(0, weights[key]));
  const total = values.reduce((sum, value) => sum + value, 0);
  if (total <= 0) return { ...DEFAULT_WEIGHTS };

  const result: Weights = { w1: 0, w2: 0, w3: 0, w4: 0, w5: 0, w6: 0, w7: 0 };
  WEIGHT_KEYS.forEach((key, index) => {
    result[key] = values[index] / total;
  });
  return result;
}

export function passesHardFilters(segment: Segment, minMonths: number): boolean {
  return (
    segment.legal_access && !segment.impassable_barrier && segment.months_navigable >= minMonths
  );
}

export function filterSegments(segments: Segment[], minMonths: number): Segment[] {
  return segments.filter((segment) => passesHardFilters(segment, minMonths));
}

export function scoreContributions(segment: Segment, weights: Weights): Contribution[] {
  const w = normaliseWeights(weights);
  return [
    { key: 'cargo_value', label: 'Cargo value', value: w.w1 * segment.cargo_value, positive: true },
    {
      key: 'depth_reliability',
      label: 'Depth reliability',
      value: w.w2 * segment.depth_reliability,
      positive: true,
    },
    {
      key: 'road_weakness',
      label: 'Road weakness',
      value: w.w3 * segment.road_weakness,
      positive: true,
    },
    {
      key: 'mining_pressure',
      label: 'Mining pressure',
      value: w.w4 * segment.mining_pressure,
      positive: true,
    },
    {
      key: 'security_linkage',
      label: 'Security linkage',
      value: w.w5 * segment.security_linkage,
      positive: true,
    },
    {
      key: 'habitat_sensitivity',
      label: 'Habitat sensitivity',
      value: -w.w6 * segment.habitat_sensitivity,
      positive: false,
    },
    {
      key: 'clearing_cost',
      label: 'Clearing cost',
      value: -w.w7 * segment.clearing_cost,
      positive: false,
    },
  ];
}

export function scoreSegment(segment: Segment, weights: Weights): number {
  return scoreContributions(segment, weights).reduce(
    (sum, contribution) => sum + contribution.value,
    0,
  );
}

export function rankSegments(
  segments: Segment[],
  weights: Weights,
  minMonths: number,
): RankedSegment[] {
  return filterSegments(segments, minMonths)
    .map((segment) => ({ segment, score: scoreSegment(segment, weights) }))
    .sort((a, b) => b.score - a.score || a.segment.id.localeCompare(b.segment.id));
}

export function edgeCost(segment: Segment, drySeasonMultiplier: number): number {
  return segment.travel_time + segment.hazard_penalty * Math.max(0, drySeasonMultiplier);
}

export function buildGraph(segments: Segment[], minMonths: number): RouteGraph {
  const graph: RouteGraph = new Map();

  for (const segment of filterSegments(segments, minMonths)) {
    if (!graph.has(segment.from_dock)) graph.set(segment.from_dock, []);
    if (!graph.has(segment.to_dock)) graph.set(segment.to_dock, []);
    graph.get(segment.from_dock)?.push({ to: segment.to_dock, segment });
    graph.get(segment.to_dock)?.push({ to: segment.from_dock, segment });
  }

  for (const edges of graph.values()) {
    edges.sort((a, b) => a.to.localeCompare(b.to) || a.segment.id.localeCompare(b.segment.id));
  }

  return graph;
}

export function dijkstra(
  graph: RouteGraph,
  startDock: string,
  endDock: string,
  drySeasonMultiplier: number,
): RouteResult | null {
  if (startDock === endDock) return { nodes: [startDock], segmentIds: [], cost: 0 };
  if (!graph.has(startDock) || !graph.has(endDock)) return null;

  const distances = new Map<string, number>();
  const previous = new Map<string, { node: string; segmentId: string }>();
  const visited = new Set<string>();

  for (const node of graph.keys()) distances.set(node, Number.POSITIVE_INFINITY);
  distances.set(startDock, 0);

  let searching = true;
  while (searching) {
    let current: string | undefined;
    let bestDistance = Number.POSITIVE_INFINITY;

    for (const [node, distance] of distances) {
      if (visited.has(node) || distance > bestDistance) continue;
      if (
        distance < bestDistance ||
        (distance === bestDistance && current !== undefined && node < current)
      ) {
        bestDistance = distance;
        current = node;
      }
    }

    if (current === undefined || !Number.isFinite(bestDistance) || current === endDock) {
      searching = false;
      break;
    }
    visited.add(current);

    for (const edge of graph.get(current) ?? []) {
      if (visited.has(edge.to)) continue;
      const candidate = bestDistance + edgeCost(edge.segment, drySeasonMultiplier);
      const existing = distances.get(edge.to) ?? Number.POSITIVE_INFINITY;
      const existingPrevious = previous.get(edge.to);
      const isBetter = candidate < existing;
      const isDeterministicTie =
        candidate === existing &&
        existingPrevious !== undefined &&
        edge.segment.id < existingPrevious.segmentId;

      if (isBetter || isDeterministicTie) {
        distances.set(edge.to, candidate);
        previous.set(edge.to, { node: current, segmentId: edge.segment.id });
      }
    }
  }

  const finalDistance = distances.get(endDock);
  if (finalDistance === undefined || !Number.isFinite(finalDistance)) return null;

  const nodes = [endDock];
  const segmentIds: string[] = [];
  let cursor = endDock;

  while (cursor !== startDock) {
    const step = previous.get(cursor);
    if (!step) return null;
    nodes.unshift(step.node);
    segmentIds.unshift(step.segmentId);
    cursor = step.node;
  }

  return { nodes, segmentIds, cost: finalDistance };
}

export function findBestRoute(
  segments: Segment[],
  startDock: string,
  endDock: string,
  minMonths: number,
  drySeasonMultiplier: number,
): RouteResult | null {
  return dijkstra(buildGraph(segments, minMonths), startDock, endDock, drySeasonMultiplier);
}

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function routeKey(route: RouteResult | null): string | null {
  return route ? route.nodes.join('>') : null;
}

export function runSensitivity(input: SensitivityInput): SensitivityResult {
  const segments = input.segments;
  const trials = input.trials ?? 200;
  const seed = input.seed ?? 20261130;
  const random = createSeededRng(seed);

  const baselineTop = rankSegments(segments, input.weights, input.minMonths)[0] ?? null;
  const baselineRoute = findBestRoute(
    segments,
    input.startDock,
    input.endDock,
    input.minMonths,
    input.drySeasonMultiplier,
  );
  const baselineRouteKey = routeKey(baselineRoute);

  const segmentTopCounts: Record<string, number> = {};
  for (const segment of segments) segmentTopCounts[segment.id] = 0;

  const routeCounts: Record<string, number> = {};
  const routeDetails: Record<string, { nodes: string[]; segmentIds: string[] }> = {};
  if (baselineRoute && baselineRouteKey) {
    routeCounts[baselineRouteKey] = 0;
    routeDetails[baselineRouteKey] = {
      nodes: baselineRoute.nodes,
      segmentIds: baselineRoute.segmentIds,
    };
  }

  for (let trial = 0; trial < trials; trial += 1) {
    const perturbed: Weights = {
      w1: clampWeight(input.weights.w1 * (0.8 + random() * 0.4)),
      w2: clampWeight(input.weights.w2 * (0.8 + random() * 0.4)),
      w3: clampWeight(input.weights.w3 * (0.8 + random() * 0.4)),
      w4: clampWeight(input.weights.w4 * (0.8 + random() * 0.4)),
      w5: clampWeight(input.weights.w5 * (0.8 + random() * 0.4)),
      w6: clampWeight(input.weights.w6 * (0.8 + random() * 0.4)),
      w7: clampWeight(input.weights.w7 * (0.8 + random() * 0.4)),
    };

    const top = rankSegments(segments, perturbed, input.minMonths)[0];
    if (top) segmentTopCounts[top.segment.id] += 1;

    const route = findBestRoute(
      segments,
      input.startDock,
      input.endDock,
      input.minMonths,
      input.drySeasonMultiplier,
    );
    const key = routeKey(route);
    if (route && key) {
      routeCounts[key] = (routeCounts[key] ?? 0) + 1;
      routeDetails[key] = { nodes: route.nodes, segmentIds: route.segmentIds };
    }
  }

  return {
    trials,
    seed,
    baselineTopSegmentId: baselineTop?.segment.id ?? null,
    segmentTopCounts,
    baselineRouteKey,
    routeCounts,
    routeDetails,
  };
}
