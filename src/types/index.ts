import { z } from 'zod';

export const verificationStatusSchema = z.enum(['verified', 'needs_verification']);

const idSchema = z.string().regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers and hyphens.');
const urlSchema = z.string().regex(/^(https?:\/\/|\/)/, 'Use an http(s) URL or an internal path.');

const EMAIL_PATTERN = /[^\s@]+@[^\s@]+\.[^\s@]+/i;
const URL_PATTERN =
  /(https?:\/\/|www\.|\b(?:[a-z0-9-]+\.)+(?:com|org|net|gov|edu|gh|io|co|tv|me|info|biz)\b|\b\d{1,3}(?:\.\d{1,3}){3}\b)/i;
const PHONE_PATTERN = /(?:\+?233[\s.-]?)?(?:0[\s.-]?)?\d(?:[\s.-]?\d){8,}/;

export function containsPersonalContact(value: string): boolean {
  return EMAIL_PATTERN.test(value) || URL_PATTERN.test(value) || PHONE_PATTERN.test(value);
}

function contactFreeRefinement(value: string, ctx: z.RefinementCtx, field: string): void {
  if (!containsPersonalContact(value)) return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message: `${field} must not include an email address, phone number or URL.`,
  });
}

function safeText(max: number, field: string) {
  return z
    .string()
    .trim()
    .min(1, `${field} is required.`)
    .max(max, `${field} must be ${max} characters or fewer.`)
    .superRefine((value, ctx) => contactFreeRefinement(value, ctx, field));
}

function safeOptionalText(max: number, field: string) {
  return z
    .string()
    .trim()
    .max(max, `${field} must be ${max} characters or fewer.`)
    .superRefine((value, ctx) => contactFreeRefinement(value, ctx, field))
    .nullable()
    .optional();
}

export const stakeholderTypeSchema = z.enum([
  'miner',
  'farmer',
  'fisher',
  'woman',
  'youth',
  'boat_operator',
  'community_leader',
  'researcher',
  'other',
]);

export const regionSchema = z.enum([
  'Western',
  'Western North',
  'Central',
  'Eastern',
  'Volta',
  'Greater Accra',
  'Other Ghana',
]);

export const sourceSchema = z.object({
  id: idSchema,
  title: z.string().min(1),
  publisher: z.string().min(1),
  date: z.string().min(1),
  url: urlSchema,
  claims_supported: z.array(z.string().min(1)).min(1),
  verification_status: verificationStatusSchema,
  note: z.string().optional(),
});

export const indicatorSchema = z.object({
  id: idSchema,
  title: z.string().min(1),
  river: z.string().min(1),
  type: z.string().min(1),
  value_text: z.string().min(1),
  value_min: z.number().nullable(),
  value_max: z.number().nullable(),
  unit: z.string().nullable(),
  date: z.string().min(1),
  source_id: idSchema,
  verification_status: verificationStatusSchema,
  note: z.string(),
  chart_group: z.enum(['turbidity', 'land_loss', 'excavators']).nullable(),
  conflict_group: z.string().nullable(),
});

const unitInterval = z.number().min(0).max(1);

export const segmentSchema = z.object({
  id: idSchema,
  label: z.string().min(1),
  river_group: z.enum(['Candidate River A', 'Candidate River B', 'Candidate River C']),
  from_dock: z.string().min(1),
  to_dock: z.string().min(1),
  depth_reliability: unitInterval,
  cargo_value: unitInterval,
  road_weakness: unitInterval,
  mining_pressure: unitInterval,
  security_linkage: unitInterval,
  habitat_sensitivity: unitInterval,
  clearing_cost: unitInterval,
  legal_access: z.boolean(),
  impassable_barrier: z.boolean(),
  months_navigable: z.number().int().min(0).max(12),
  travel_time: z.number().nonnegative(),
  hazard_penalty: unitInterval,
  illustrative: z.literal(true),
});

export const phase0StatusSchema = z.enum(['not started', 'planning', 'running', 'complete']);

export const phase0PackageSchema = z.object({
  id: idSchema,
  order: z.number().int().positive(),
  title: z.string().min(1),
  question: z.string().min(1),
  decision: z.string().min(1),
  status: phase0StatusSchema,
  open_questions: z.array(z.string().min(1)).min(1),
  output_links: z
    .array(
      z.object({
        label: z.string().min(1),
        url: urlSchema,
      }),
    )
    .min(1),
  summary: z.string().min(1),
});

export const voiceSchema = z
  .object({
    id: idSchema,
    stakeholder_type: stakeholderTypeSchema,
    region: regionSchema,
    statement: safeText(1200, 'Statement'),
    prompt_response: safeOptionalText(1200, 'Prompt response'),
    is_group: z.boolean(),
    group_name: safeOptionalText(120, 'Group name'),
    approved_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD.'),
  })
  .superRefine((value, ctx) => {
    validateGroupRepresentation(value, ctx);
  });

export const voiceSubmissionSchema = z
  .object({
    stakeholder_type: stakeholderTypeSchema,
    region: regionSchema,
    statement: safeText(1200, 'Statement'),
    prompt_response: safeOptionalText(1200, 'Prompt response'),
    is_group: z.boolean(),
    group_name: safeOptionalText(120, 'Group name'),
    consent: z.literal(true, {
      errorMap: () => ({ message: 'Consent is required before submitting.' }),
    }),
  })
  .superRefine((value, ctx) => {
    validateGroupRepresentation(value, ctx);
  });

function validateGroupRepresentation(
  value: { is_group: boolean; group_name?: string | null },
  ctx: z.RefinementCtx,
): void {
  const groupName = value.group_name?.trim();
  if (value.is_group && !groupName) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['group_name'],
      message: 'Add the community association name for a group statement.',
    });
  }
  if (!value.is_group && groupName) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['group_name'],
      message: 'A group name is only used for group representative statements.',
    });
  }
}

export const mistakeReportSubmissionSchema = z.object({
  source_id: z.string().trim().min(1, 'Choose a source.'),
  claim: z.string().trim().min(1, 'Describe the claim.').max(300),
  correction: z.string().trim().min(1, 'Describe the correction.').max(1200),
  note: z.string().trim().max(600).optional(),
});

export const contributionRoleSchema = z.enum(['researcher', 'student', 'partner', 'other']);

const contributionFields = z.object({
  role: contributionRoleSchema,
  organisation: z.string().trim().max(120).optional(),
  message: z.string().trim().min(1, 'Describe your idea or offer.').max(2000),
  credit_me: z.boolean(),
  name: z.string().trim().max(80).nullable().optional(),
});

function validateCredit(
  value: { credit_me: boolean; name?: string | null },
  ctx: z.RefinementCtx,
): void {
  const name = value.name?.trim();
  if (value.credit_me && !name) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['name'],
      message: 'Add the name you want credited.',
    });
  }
  if (!value.credit_me && name) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['name'],
      message: 'Remove the name if you do not want to be credited.',
    });
  }
}

export const contributionSubmissionSchema = contributionFields.superRefine((value, ctx) => {
  validateCredit(value, ctx);
});

export const contributionSchema = contributionFields
  .extend({
    id: idSchema,
    approved_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD.'),
  })
  .superRefine((value, ctx) => {
    validateCredit(value, ctx);
  });

export interface LearnItem {
  title: string;
  body: string;
  items?: LearnItem[];
}

export const learnItemSchema: z.ZodType<LearnItem> = z.lazy(() =>
  z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    items: z.array(learnItemSchema).optional(),
  }),
);

export const learnSectionSchema = z.object({
  id: idSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  kind: z.enum(['dpsir', 'problem_tree', 'objective_tree', 'layers', 'lessons', 'glossary']),
  items: z.array(learnItemSchema).min(1),
});

export const sourcesSchema = z.array(sourceSchema).min(1);
export const indicatorsSchema = z.array(indicatorSchema).min(1);
export const segmentsSchema = z.array(segmentSchema).min(1);
export const phase0PackagesSchema = z.array(phase0PackageSchema).min(1);
export const learnSectionsSchema = z.array(learnSectionSchema).min(1);
export const voicesSchema = z.array(voiceSchema);
export const contributionsSchema = z.array(contributionSchema);

export type Source = z.infer<typeof sourceSchema>;
export type Indicator = z.infer<typeof indicatorSchema>;
export type Segment = z.infer<typeof segmentSchema>;
export type Phase0Package = z.infer<typeof phase0PackageSchema>;
export type Voice = z.infer<typeof voiceSchema>;
export type VoiceSubmission = z.infer<typeof voiceSubmissionSchema>;
export type MistakeReportSubmission = z.infer<typeof mistakeReportSubmissionSchema>;
export type Contribution = z.infer<typeof contributionSchema>;
export type ContributionSubmission = z.infer<typeof contributionSubmissionSchema>;
export type LearnSection = z.infer<typeof learnSectionSchema>;
export type VerificationStatus = z.infer<typeof verificationStatusSchema>;
