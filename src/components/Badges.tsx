import { useId } from 'react';

export type VerificationStatus = 'verified' | 'needs_verification';

function VerifiedIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
      <path d="M6.2 11.3 2.9 8l1.1-1.1 2.2 2.2 5.8-5.8L13.1 4.4 6.2 11.3Z" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
      <path d="M8 1.5 15 14H1L8 1.5Zm0 4v4.2h.1V5.5H8Zm0 5.4a.85.85 0 1 0 0 1.7.85.85 0 0 0 0-1.7Z" />
    </svg>
  );
}

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const tooltipId = useId();

  if (status === 'verified') {
    return (
      <span className="badge-verified whitespace-nowrap">
        <VerifiedIcon />
        Verified
      </span>
    );
  }

  return (
    <button
      type="button"
      className="badge-warning group relative cursor-help whitespace-nowrap"
      title="Check the original source."
      aria-label="Needs verification. Check the original source."
      aria-describedby={tooltipId}
    >
      <WarningIcon />
      Needs verification
      <span
        id={tooltipId}
        role="tooltip"
        className="invisible absolute bottom-full left-1/2 z-50 mb-2 w-48 -translate-x-1/2 rounded-md border border-line bg-surface px-2 py-1 text-left text-[11px] normal-case tracking-normal text-ink shadow-soft group-hover:visible group-focus-within:visible"
      >
        Check the original source.
      </span>
    </button>
  );
}

export function IllustrativeBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`badge-illustrative whitespace-nowrap ${className}`}>
      <WarningIcon />
      ILLUSTRATIVE – not real measurements
    </span>
  );
}
