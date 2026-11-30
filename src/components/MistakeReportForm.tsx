import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { noContactDetails } from '@/lib/forms';
import { submitNetlifyForm } from '@/lib/netlify';

interface MistakeValues {
  'bot-field': string;
  source_id: string;
  claim: string;
  correction: string;
  note: string;
}

export function MistakeReportForm() {
  const [searchParams] = useSearchParams();
  const sourceParam = searchParams.get('report') ?? '';
  const claimParam = searchParams.get('claim') ?? '';
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MistakeValues>({
    defaultValues: {
      'bot-field': '',
      source_id: sourceParam,
      claim: claimParam,
      correction: '',
      note: '',
    },
  });

  useEffect(() => {
    reset({
      'bot-field': '',
      source_id: sourceParam,
      claim: claimParam,
      correction: '',
      note: '',
    });
  }, [claimParam, reset, sourceParam]);

  const onSubmit = handleSubmit(async (values) => {
    if (values['bot-field']) return;
    setStatus('idle');
    try {
      await submitNetlifyForm('mistake-report', {
        source_id: values.source_id,
        claim: values.claim,
        correction: values.correction.trim(),
        note: values.note.trim(),
      });
      setStatus('success');
      reset({ 'bot-field': '', source_id: '', claim: '', correction: '', note: '' });
    } catch {
      setStatus('error');
    }
  });

  return (
    <form onSubmit={onSubmit} className="mt-4 max-w-2xl space-y-4" noValidate>
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="mistake-bot-field">Bot field</label>
        <input id="mistake-bot-field" type="text" tabIndex={-1} autoComplete="off" {...register('bot-field')} />
      </div>
      <input type="hidden" {...register('source_id')} />
      <input type="hidden" {...register('claim')} />

      {claimParam ? (
        <p className="rounded-lg bg-canvas p-3 text-xs text-muted">
          Reporting: <span className="font-medium text-ink">{claimParam}</span>
        </p>
      ) : null}

      <div>
        <label className="field-label" htmlFor="correction">
          What is wrong?
        </label>
        <textarea
          id="correction"
          className="field-control"
          rows={4}
          aria-describedby={errors.correction ? 'correction-error' : undefined}
          {...register('correction', {
            required: 'Describe the correction before submitting.',
            minLength: { value: 20, message: 'Please write at least 20 characters.' },
            validate: noContactDetails(),
          })}
        />
        {errors.correction ? (
          <p id="correction-error" role="alert" className="mt-1 text-xs font-medium text-accent">
            {errors.correction.message}
          </p>
        ) : null}
      </div>

      <div>
        <label className="field-label" htmlFor="mistake-note">
          Supporting note, optional
        </label>
        <textarea
          id="mistake-note"
          className="field-control"
          rows={3}
          {...register('note', { validate: noContactDetails() })}
        />
      </div>

      <button className="btn-primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send correction'}
      </button>

      {status === 'success' ? (
        <p role="status" className="rounded-lg bg-teal/10 p-3 text-sm font-medium text-teal">
          Thank you. The maintainer will review this correction.
        </p>
      ) : null}
      {status === 'error' ? (
        <p role="alert" className="rounded-lg bg-accent-soft p-3 text-sm font-medium text-accent">
          The correction did not send. Please try again later.
        </p>
      ) : null}
    </form>
  );
}
