import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { PageHeader } from '@/components/PageHeader';
import { checkboxValue, noContactDetails } from '@/lib/forms';
import { submitNetlifyForm } from '@/lib/netlify';

interface ContributionValues {
  'bot-field': string;
  role: string;
  organisation: string;
  message: string;
  credit_me: boolean;
  name: string;
}

const roleOptions = [
  ['researcher', 'Researcher'],
  ['student', 'Student'],
  ['partner', 'Partner'],
  ['other', 'Other'],
];

export default function Contribute() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContributionValues>({
    defaultValues: {
      'bot-field': '',
      role: 'researcher',
      organisation: '',
      message: '',
      credit_me: false,
      name: '',
    },
  });
  const creditMe = watch('credit_me');

  const onSubmit = handleSubmit(async (values) => {
    if (values['bot-field']) return;
    setStatus('idle');
    try {
      await submitNetlifyForm('contribution', {
        role: values.role,
        organisation: values.organisation.trim(),
        message: values.message.trim(),
        credit_me: checkboxValue(values.credit_me),
        name: values.name.trim(),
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
        eyebrow="Contribute"
        title="Contribute evidence or a correction"
        description="Offer a verified source, a method note, or a correction. Submissions are reviewed before anything appears on the site."
      >
        <p className="mt-5 max-w-3xl rounded-lg border border-line bg-surface p-3 text-sm leading-6 text-muted">
          There is no email or phone field. If you ask for credit, provide only the public name you want shown; it will
          still be reviewed before publication.
        </p>
      </PageHeader>

      <form onSubmit={onSubmit} className="card max-w-3xl space-y-5" noValidate>
        <div aria-hidden="true" className="absolute left-[-9999px]">
          <label htmlFor="contribution-bot-field">Bot field</label>
          <input id="contribution-bot-field" type="text" tabIndex={-1} autoComplete="off" {...register('bot-field')} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="contribution-role">
              Role
            </label>
            <select id="contribution-role" className="field-control" {...register('role')}>
              {roleOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="organisation">
              Organisation, optional
            </label>
            <input id="organisation" className="field-control" {...register('organisation')} />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="contribution-message">
            What can you contribute?
          </label>
          <textarea
            id="contribution-message"
            className="field-control"
            rows={6}
            aria-describedby={errors.message ? 'contribution-error' : 'contribution-help'}
            {...register('message', {
              required: 'Write a short note before submitting.',
              minLength: { value: 20, message: 'Please write at least 20 characters.' },
              validate: noContactDetails(),
            })}
          />
          <p id="contribution-help" className="mt-1 text-xs text-muted">
            You can include a public source link in the note. Do not include emails or phone numbers.
          </p>
          {errors.message ? (
            <p id="contribution-error" role="alert" className="mt-1 text-xs font-medium text-accent">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <label className="flex items-start gap-3 text-sm text-ink">
          <input className="field-checkbox mt-1" type="checkbox" {...register('credit_me')} />
          Credit me publicly if this is used
        </label>
        {creditMe ? (
          <div>
            <label className="field-label" htmlFor="credit-name">
              Public name
            </label>
            <input
              id="credit-name"
              className="field-control"
              {...register('name', {
                validate: (value) => !creditMe || value.trim().length > 0 || 'Add the public name you want used.',
              })}
            />
            {errors.name ? (
              <p role="alert" className="mt-1 text-xs font-medium text-accent">
                {errors.name.message}
              </p>
            ) : null}
          </div>
        ) : null}

        <button className="btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send contribution'}
        </button>

        {status === 'success' ? (
          <p role="status" className="rounded-lg bg-teal/10 p-3 text-sm font-medium text-teal">
            Thank you. Your contribution is queued for review.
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
