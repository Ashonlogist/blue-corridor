import { z } from 'zod';
import { noContactDetails, noContactInfo } from '@/lib/forms';

export const voiceSchema = z
  .object({
    'bot-field': z.string(),
    stakeholder_type: z.enum([
      'miner',
      'farmer',
      'fisher',
      'woman',
      'youth',
      'boat_operator',
      'community_leader',
      'researcher',
      'other',
    ]),
    region: z.enum([
      'Western',
      'Western North',
      'Central',
      'Eastern',
      'Volta',
      'Greater Accra',
      'Other Ghana',
    ]),
    statement: z
      .string()
      .min(20, 'Please write at least 20 characters.')
      .refine(
        (value) => noContactInfo()(value) === true,
        'Do not include emails, phone numbers or links.',
      ),
    prompt_response: z
      .string()
      .min(1, 'Respond to the prompt before submitting.')
      .refine(
        (value) => noContactInfo()(value) === true,
        'Do not include emails, phone numbers or links.',
      ),
    is_group: z.boolean(),
    group_name: z.string(),
    consent: z.boolean().refine((value) => value, 'Consent is required.'),
  })
  .superRefine((data, context) => {
    if (data.is_group && data.group_name.trim().length === 0) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['group_name'],
        message: 'Add a group label or uncheck group submission.',
      });
    }
    if (data.group_name.trim().length > 0 && noContactInfo()(data.group_name) !== true) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['group_name'],
        message: 'Do not include emails, phone numbers or links.',
      });
    }
  });

export const contributionSchema = z
  .object({
    'bot-field': z.string(),
    role: z.enum(['researcher', 'student', 'partner', 'other']),
    organisation: z.string(),
    message: z
      .string()
      .min(20, 'Please write at least 20 characters.')
      .refine(
        (value) => noContactDetails()(value) === true,
        'Do not include emails or phone numbers.',
      ),
    credit_me: z.boolean(),
    name: z.string(),
  })
  .superRefine((data, context) => {
    if (data.credit_me && data.name.trim().length === 0) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['name'],
        message: 'Add the public name you want used.',
      });
    }
  });

export const mistakeReportSchema = z.object({
  'bot-field': z.string(),
  source_id: z.string(),
  claim: z.string(),
  correction: z
    .string()
    .min(20, 'Please write at least 20 characters.')
    .refine(
      (value) => noContactDetails()(value) === true,
      'Do not include emails or phone numbers.',
    ),
  note: z
    .string()
    .refine(
      (value) => noContactDetails()(value) === true,
      'Do not include emails or phone numbers.',
    ),
});

export type VoiceValues = z.infer<typeof voiceSchema>;
export type ContributionValues = z.infer<typeof contributionSchema>;
export type MistakeValues = z.infer<typeof mistakeReportSchema>;
