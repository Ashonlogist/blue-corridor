import { describe, expect, it } from 'vitest';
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
} from '@/types';
import { getConflictIndicators, getSource, indicators, segments, voices } from '@/lib/data';

describe('curated JSON data', () => {
  it('validates every JSON file with Zod', () => {
    expect(sourcesSchema.safeParse(sourcesJson).success).toBe(true);
    expect(indicatorsSchema.safeParse(indicatorsJson).success).toBe(true);
    expect(phase0PackagesSchema.safeParse(phase0Json).success).toBe(true);
    expect(segmentsSchema.safeParse(segmentsJson).success).toBe(true);
    expect(learnSectionsSchema.safeParse(learnJson).success).toBe(true);
    expect(voicesSchema.safeParse(voicesJson).success).toBe(true);
    expect(contributionsSchema.safeParse(contributionsJson).success).toBe(true);
  });

  it('references a source for every indicator', () => {
    for (const indicator of indicators) {
      const source = getSource(indicator.source_id);
      expect(source, `Missing source for ${indicator.id}`).toBeDefined();
      expect(source?.url).toMatch(/^(https?:\/\/|\/)/);
      expect(['verified', 'needs_verification']).toContain(indicator.verification_status);
    }
  });

  it('keeps conflicting cocoa and excavator figures side by side', () => {
    expect(getConflictIndicators('cocoa_loss')).toHaveLength(2);
    expect(getConflictIndicators('excavators')).toHaveLength(2);
  });

  it('ships twelve illustrative segments and no testimonies', () => {
    expect(segments).toHaveLength(12);
    expect(segments.every((segment) => segment.illustrative)).toBe(true);
    expect(voices).toEqual([]);
  });

  it('keeps the supplied source URLs', () => {
    expect(getSource('s01-gold-share')?.url).toBe(
      'https://www.riotimesonline.com/ghana-denies-illegal-mining-fight-has-failed/',
    );
    expect(getSource('s03-birim-turbidity')?.url).toBe(
      'https://www.modernghana.com/news/786037/birim-river-taking-shape-after-galamsey-fight.html',
    );
    expect(getSource('s02-ankobra-turbidity')?.verification_status).toBe('needs_verification');
  });
});
