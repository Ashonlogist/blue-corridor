import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { SourceLink } from '@/components/SourceLink';
import { phase0Packages } from '@/lib/data';
import type { Phase0Package } from '@/types';

const gates = [
  {
    number: 1,
    title: 'After survey',
    rule: 'Stop or redirect if baselines are missing, habitat risk is unacceptable, or no segment is reliably navigable.',
  },
  {
    number: 2,
    title: 'After economics',
    rule: 'Stop or redesign if conservative cargo demand and regulated fees cannot cover recurring costs.',
  },
  {
    number: 3,
    title: 'After legal review',
    rule: 'Stop or redesign if licensing, land access, fee authority or oversight cannot be made clear and auditable.',
  },
  {
    number: 4,
    title: 'After pilot',
    rule: 'Stop or redirect if safety, mercury, environmental or trust thresholds fail; a pilot is evidence, not approval.',
  },
];

function statusClass(status: Phase0Package['status']): string {
  if (status === 'complete') return 'badge-verified';
  if (status === 'running') return 'badge-illustrative';
  if (status === 'planning') return 'badge-warning';
  return 'badge border-line bg-surface text-muted';
}

function OutputLink({ link }: { link: Phase0Package['output_links'][number] }) {
  if (link.url.startsWith('/')) {
    return (
      <Link className="font-medium text-teal underline" to={link.url}>
        {link.label}
      </Link>
    );
  }
  return <SourceLink href={link.url}>{link.label}</SourceLink>;
}

export default function Phase0() {
  return (
    <>
      <PageHeader
        eyebrow="Phase 0 Tracker"
        title="Research first. Gates before any pilot."
        description="Nine research packages feed four public decision gates. A gate can stop the proposal; passing one is permission to do more research, not permission to build."
      />

      <section aria-labelledby="gates-heading" className="mb-10">
        <h2 id="gates-heading" className="mb-4 text-xl font-semibold text-ink">
          Four decision gates
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gates.map((gate) => (
            <li key={gate.number} className="card flex h-full flex-col">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-river text-sm font-bold text-white">
                {gate.number}
              </span>
              <h3 className="mt-3 text-base font-semibold text-ink">{gate.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">{gate.rule}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="packages-heading">
        <h2 id="packages-heading" className="mb-4 text-xl font-semibold text-ink">
          Nine research packages
        </h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {phase0Packages.map((item) => (
            <article key={item.id} className="card flex h-full flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="eyebrow">Package {item.order}</p>
                <span className={statusClass(item.status)}>{item.status}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-ink">Question</dt>
                  <dd className="text-muted">{item.question}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Decision it feeds</dt>
                  <dd className="text-muted">{item.decision}</dd>
                </div>
              </dl>
              <div className="mt-4 flex-1">
                <p className="text-sm font-semibold text-ink">Open questions</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted">
                  {item.open_questions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 border-t border-line pt-3">
                <p className="text-xs font-semibold text-ink">Outputs and method links</p>
                <ul className="mt-2 flex flex-wrap gap-3 text-xs">
                  {item.output_links.map((link) => (
                    <li key={link.url}>
                      <OutputLink link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
