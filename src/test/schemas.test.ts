import { describe, expect, it } from 'vitest';
import { contributionSubmissionSchema, voiceSchema, voiceSubmissionSchema } from '@/types';

const validVoice = {
  stakeholder_type: 'fisher',
  region: 'Western',
  statement: 'We need safer landings and cleaner water.',
  prompt_response: 'Predictable income and fair conditions.',
  is_group: false,
  group_name: null,
  consent: true as const,
};

describe('voice submission schema', () => {
  it('accepts a region-level statement with consent', () => {
    expect(voiceSubmissionSchema.safeParse(validVoice).success).toBe(true);
  });

  it.each([
    ['email', 'Write to me at person@example.com please.'],
    ['phone', 'Call 024 123 4567 about this.'],
    ['url', 'Read https://example.com for details.'],
    ['www URL', 'Details are on www.example.com.'],
  ])('rejects %s in a voice statement', (_label, statement) => {
    const result = voiceSubmissionSchema.safeParse({ ...validVoice, statement });
    expect(result.success).toBe(false);
  });

  it('rejects contact details in the prompt response and group name', () => {
    expect(
      voiceSubmissionSchema.safeParse({
        ...validVoice,
        is_group: true,
        group_name: 'Western Fishers Association',
        prompt_response: 'Visit www.example.com',
      }).success,
    ).toBe(false);
    expect(
      voiceSubmissionSchema.safeParse({
        ...validVoice,
        is_group: true,
        group_name: 'Contact 0201234567',
      }).success,
    ).toBe(false);
  });

  it('requires consent and correct group representation', () => {
    expect(voiceSubmissionSchema.safeParse({ ...validVoice, consent: false }).success).toBe(false);
    expect(
      voiceSubmissionSchema.safeParse({ ...validVoice, is_group: true, group_name: null }).success,
    ).toBe(false);
    expect(
      voiceSubmissionSchema.safeParse({
        ...validVoice,
        is_group: false,
        group_name: 'A group name',
      }).success,
    ).toBe(false);
  });

  it('enforces the 1,200 character limit', () => {
    expect(
      voiceSubmissionSchema.safeParse({ ...validVoice, statement: 'a'.repeat(1201) }).success,
    ).toBe(false);
  });

  it('validates approved public voice records with the same privacy rules', () => {
    expect(
      voiceSchema.safeParse({
        id: 'voice-001',
        stakeholder_type: 'farmer',
        region: 'Western North',
        statement: 'Cocoa farms need reliable protection.',
        prompt_response: null,
        is_group: false,
        group_name: null,
        approved_on: '2026-11-30',
      }).success,
    ).toBe(true);
  });
});

describe('contribution submission schema', () => {
  const base = {
    role: 'researcher',
    organisation: 'University of Ghana',
    message: 'I can help with hydrology methods.',
    credit_me: false,
    name: null,
  };

  it('accepts an uncredited contribution', () => {
    expect(contributionSubmissionSchema.safeParse(base).success).toBe(true);
  });

  it('requires a name when credit is requested', () => {
    expect(contributionSubmissionSchema.safeParse({ ...base, credit_me: true }).success).toBe(
      false,
    );
    expect(
      contributionSubmissionSchema.safeParse({ ...base, credit_me: true, name: 'Approved Name' })
        .success,
    ).toBe(true);
  });

  it('rejects a name when credit is not requested', () => {
    expect(contributionSubmissionSchema.safeParse({ ...base, name: 'Approved Name' }).success).toBe(
      false,
    );
  });
});
