import { Link } from 'react-router-dom';
import { VerificationBadge } from '@/components/Badges';
import { MistakeReportForm } from '@/components/MistakeReportForm';
import { PageHeader } from '@/components/PageHeader';
import { SourceLink } from '@/components/SourceLink';
import { sources } from '@/lib/data';

function SourceUrl({ url }: { url: string }) {
  if (url.startsWith('/')) {
    return (
      <Link className="font-medium text-teal underline" to={url}>
        Internal source note
      </Link>
    );
  }
  return <SourceLink href={url}>{url}</SourceLink>;
}

export default function Sources() {
  return (
    <>
      <PageHeader
        eyebrow="Sources and Methods"
        title="Every figure, traceable"
        description="This ledger lists the curated sources used across the site. Needs-verification means the original source must be checked before the figure is relied on."
      />

      <section aria-labelledby="source-table-heading" className="card overflow-hidden">
        <h2 id="source-table-heading" className="sr-only">
          Source ledger
        </h2>
        <div className="overflow-x-auto">
          <table className="table-basic min-w-[960px]">
            <caption className="sr-only">
              All curated sources, their claims and verification status
            </caption>
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Publisher</th>
                <th scope="col">Date</th>
                <th scope="col">Claims supported</th>
                <th scope="col">URL</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((source) => (
                <tr key={source.id}>
                  <th scope="row" className="font-semibold text-ink">
                    {source.title}
                  </th>
                  <td>{source.publisher}</td>
                  <td>{source.date}</td>
                  <td>
                    <ul className="list-disc space-y-1 pl-4">
                      {source.claims_supported.map((claim) => (
                        <li key={claim}>{claim}</li>
                      ))}
                    </ul>
                    {source.note ? <p className="mt-2 text-xs text-muted">{source.note}</p> : null}
                  </td>
                  <td className="break-all">
                    <SourceUrl url={source.url} />
                  </td>
                  <td>
                    <VerificationBadge status={source.verification_status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="excavator-range" className="card mt-6">
        <h2 className="text-lg font-semibold text-ink">Excavator range: source gap</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          The seed list supplies a range of roughly 1,300 to over 2,000 tracked excavators but does
          not include the original report URLs. Both entries are marked needs verification and link
          back to this note rather than to a guessed article. They must not be treated as confirmed
          sources until the original reports are identified.
        </p>
      </section>

      <section id="mistake-report-form" className="card mt-6">
        <h2 className="text-lg font-semibold text-ink">Report a mistake</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Corrections go to the maintainer only and never appear on the site automatically. Every
          sourced claim has a shortcut here with its source preselected.
        </p>
        <MistakeReportForm />
      </section>
    </>
  );
}
