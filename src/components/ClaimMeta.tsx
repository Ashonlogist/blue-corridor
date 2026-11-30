import { Link } from 'react-router-dom';
import type { Source, VerificationStatus } from '@/types';
import { SourceLink } from '@/components/SourceLink';
import { VerificationBadge } from '@/components/Badges';

interface ClaimMetaProps {
  source: Source;
  status: VerificationStatus;
  date?: string;
  sourceLabel?: string;
}

export function ClaimMeta({ source, status, date, sourceLabel }: ClaimMetaProps) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted">
      <VerificationBadge status={status} />
      {date ? <span>Date: {date}</span> : null}
      <SourceLink href={source.url}>{sourceLabel ?? `${source.publisher} source`}</SourceLink>
      <Link
        className="font-medium text-teal underline"
        to={`/sources?report=${encodeURIComponent(source.id)}&claim=${encodeURIComponent(sourceLabel ?? source.title)}#mistake-report-form`}
      >
        Report a mistake
      </Link>
    </div>
  );
}
