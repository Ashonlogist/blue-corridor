import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { PageHeader } from '@/components/PageHeader';
import { checkboxValue, noContactInfo } from '@/lib/forms';
import { submitNetlifyForm } from '@/lib/netlify';

interface VoicesValues {
  'bot-field': string;
  stakeholder_type: string;
  region: string;
  statement: string;
  prompt_response: string;
  is_group: boolean;
  group_name: string;
  consent: boolean;
}

const stakeholderOptions = [
  ['miner', 'Miner or former miner'],
  ['farmer', 'Farmer'],
  ['fisher', 'Fisher'],
  ['woman', 'Woman'],
  ['youth', 'Youth'],
  ['boat_operator', 'Boat operator'],
  ['community_leader', 'Community leader'],
  ['researcher', 'Researcher'],
  ['other', 'Other'],
];

const regionOptions = [
  'Western',
  'Western North',
  'Central',
  'Eastern',
  'Volta',
  'Greater Accra',
  'Other Ghana',
];

export default function Voices() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<VoicesValues>({
    defaultValues: {
      'bot-field': '',
      stakeholder_type: 'other',
      region: 'Western',
      statement: '',
      prompt_response: '',
      is_group: false,
      group_name: '',
      consent: false,
    },
  });
  const isGroup = watch('is_group');

  const onSubmit = handleSubmit(async (values) => {
    if (values['bot-field']) return;
    setStatus('idle');
    try {
      await submitNetlifyForm('voices', {
        stakeholder_type: values.stakeholder_type,
        region: values.region,
        statement: values.statement.trim(),
        prompt_response: values.prompt_response.trim(),
        is_group: checkboxValue(values.is_group),
        group_name: values.group_name.trim(),
        consent: checkboxValue(values.consent),
      });
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  });

  return (
    <>
      <PageHeader
        eyebrow="Voices"
        title="Voices from the river"
        description="Share a view for the public record. Submissions are moderated before publication and individual stories appear anonymously."
      >
        <p className="mt-5 max-w-3xl rounded-lg border border-line bg-surface p-3 text-sm leading-6 text-muted">
          Do not include emails, phone numbers, links, names or other identifying details. This form has no contact
          fields. A bot trap rejects automated submissions.
        </p>
      </PageHeader>

      <form onSubmit={onSubmit} className="card max-w-3xl space-y-5" noValidate>
        <div aria-hidden="true" className="absolute left-[-9999px]">
          <label htmlFor="voices-bot-field">Bot field</label>
          <input id="voices-bot-field" type="text" tabIndex={-1} autoComplete="off" {...register('bot-field')} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="stakeholder-type">
              Stakeholder group
            </label>
            <select id="stakeholder-type" className="field-control" {...register('stakeholder_type')}>
              {stakeholderOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="region">
              Region
            </label>
            <select id="region" className="field-control" {...register('region')}>
              {regionOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="statement">
            Your statement
          </label>
          <textarea
            id="statement"
            className="field-control"
            rows={5}
            aria-describedby={errors.statement ? 'statement-error' : 'statement-help'}
            {...register('statement', {
              required: 'Write a statement before submitting.',
              minLength: { value: 20, message: 'Please write at least 20 characters.' },
              validate: noContactInfo(),
            })}
          />
          <p id="statement-help" className="mt-1 text-xs text-muted">
            Keep it specific and free of identifying details.
          </p>
          {errors.statement ? (
            <p id="statement-error" role="alert" className="mt-1 text-xs font-medium text-accent">
              {errors.statement.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="field-label" htmlFor="prompt-response">
            Prompt: what would make a corridor legitimate and safe for you?
          </label>
          <textarea
            id="prompt-response"
            className="field-control"
            rows={4}
            aria-describedby={errors.prompt_response ? 'prompt-error' : undefined}
            {...register('prompt_response', {
              required: 'Respond to the prompt before submitting.',
              validate: noContactInfo(),
            })}
          />
          {errors.prompt_response ? (
            <p id="prompt-error" role="alert" className="mt-1 text-xs font-medium text-accent">
              {errors.prompt_response.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-3 rounded-lg border border-line p-4">
          <label className="flex items-start gap-3 text-sm text-ink">
            <input className="field-checkbox mt-1" type="checkbox" {...register('is_group')} />
            This is a group submission
          </label>
          {isGroup ? (
            <div>
              <label className="field-label" htmlFor="group-name">
                Group label
              </label>
              <input
                id="group-name"
                className="field-control"
                placeholder="For example: fishing cooperative"
                {...register('group_name', {
                  validate: (value) =>
                    !isGroup || value.trim().length > 0 || 'Add a group label or uncheck group submission.',
                })}
              />
              {errors.group_name ? (
                <p role="alert" className="mt-1 text-xs font-medium text-accent">
                  {errors.group_name.message}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        <label className="flex items-start gap-3 text-sm text-ink">
          <input
            className="field-checkbox mt-1"
            type="checkbox"
            {...register('consent', { validate: (value) => value || 'Consent is required.' })}
          />
          I understand this is for research, that nothing is published automatically, and that I should not include
          identifying details.
        </label>
        {errors.consent ? (
          <p role="alert" className="text-xs font-medium text-accent">
            {errors.consent.message}
          </p>
        ) : null}

        <button className="btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send for moderation'}
        </button>

        {status === 'success' ? (
          <p role="status" className="rounded-lg bg-teal/10 p-3 text-sm font-medium text-teal">
            Received for moderation. Nothing is published automatically.
          </p>
        ) : null}
        {status === 'error' ? (
          <p role="alert" className="rounded-lg bg-accent-soft p-3 text-sm font-medium text-accent">
            The submission did not send. Please try again later.
          </p>
        ) : null}
      </form>
    </>
  );
}
