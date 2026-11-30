import type { ZodType } from 'zod';
import contributionsJson from '@/data/contributions.json';
import indicatorsJson from '@/data/indicators.json';
import learnJson from '@/data/learn.json';
import phase0Json from '@/data/phase0.json';
import segmentsJson from '@/data/segments.json';
import sourcesJson from '@/data/sources.json';
import voicesJson from '@/data/voices.json';
import {
  contributionsSchema,
  indicatorsSchema,
  learnSectionsSchema,
  phase0PackagesSchema,
  segmentsSchema,
  sourcesSchema,
  voicesSchema,
  type Contribution,
  type Indicator,
  type LearnSection,
  type Phase0Package,
  type Segment,
  type Source,
  type Voice,
} from '@/types';

function parseOrThrow<T>(schema: ZodType<T>, value: unknown, label: string): T {
  const result = schema.safeParse(value);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid ${label}: ${details}`);
  }
  return result.data;
}

export const sources: Source[] = parseOrThrow(sourcesSchema, sourcesJson, 'sources.json');
export const indicators: Indicator[] = parseOrThrow(
  indicatorsSchema,
  indicatorsJson,
  'indicators.json',
);
export const phase0Packages: Phase0Package[] = parseOrThrow(
  phase0PackagesSchema,
  phase0Json,
  'phase0.json',
);
export const segments: Segment[] = parseOrThrow(segmentsSchema, segmentsJson, 'segments.json');
export const learnSections: LearnSection[] = parseOrThrow(
  learnSectionsSchema,
  learnJson,
  'learn.json',
);
export const voices: Voice[] = parseOrThrow(voicesSchema, voicesJson, 'voices.json');
export const contributions: Contribution[] = parseOrThrow(
  contributionsSchema,
  contributionsJson,
  'contributions.json',
);

const sourceIds = new Set(sources.map((source) => source.id));

for (const indicator of indicators) {
  if (!sourceIds.has(indicator.source_id)) {
    throw new Error(
      `Invalid indicators.json: unknown source_id "${indicator.source_id}" on ${indicator.id}.`,
    );
  }
}

const idsByFile: Record<string, string[]> = {
  sources: sources.map((item) => item.id),
  indicators: indicators.map((item) => item.id),
  phase0: phase0Packages.map((item) => item.id),
  segments: segments.map((item) => item.id),
  learn: learnSections.map((item) => item.id),
  voices: voices.map((item) => item.id),
  contributions: contributions.map((item) => item.id),
};

for (const [label, ids] of Object.entries(idsByFile)) {
  if (new Set(ids).size !== ids.length) {
    throw new Error(`Invalid ${label}: duplicate ids.`);
  }
}

const sourceById = new Map(sources.map((source) => [source.id, source]));

export function getSource(id: string): Source | undefined {
  return sourceById.get(id);
}

export function getIndicatorsByChartGroup(group: Indicator['chart_group']): Indicator[] {
  return indicators.filter((indicator) => indicator.chart_group === group);
}

export function getConflictIndicators(group: string): Indicator[] {
  return indicators.filter((indicator) => indicator.conflict_group === group);
}

export const data = {
  sources,
  indicators,
  phase0Packages,
  segments,
  learnSections,
  voices,
  contributions,
};
