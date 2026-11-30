import { Link } from 'react-router-dom';
import { VerificationBadge } from '@/components/Badges';
import { PageHeader } from '@/components/PageHeader';
import { learnSections } from '@/lib/data';
import type { LearnItem, LearnSection } from '@/types';

function LearnBranch({ item, depth = 0 }: { item: LearnItem; depth?: number }) {
  return (
    <details className="rounded-lg border border-line bg-surface p-3" open={depth === 0}>
      <summary className="cursor-pointer font-semibold text-ink">{item.title}</summary>
      <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
      {item.items?.length ? (
        <div className="mt-3 space-y-2 border-l border-line pl-3">
          {item.items.map((child) => (
            <LearnBranch key={child.title} item={child} depth={depth + 1} />
          ))}
        </div>
      ) : null}
    </details>
  );
}

function DpsirView({ section }: { section: LearnSection }) {
  return (
    <div className="overflow-x-auto">
      <table className="table-basic min-w-[720px]">
        <caption className="sr-only">DPSIR framework applied to galamsey</caption>
        <thead>
          <tr>
            <th scope="col">Stage</th>
            <th scope="col">What it means here</th>
            <th scope="col">Examples</th>
          </tr>
        </thead>
        <tbody>
          {section.items.map((item) => (
            <tr key={item.title}>
              <th scope="row" className="font-semibold text-ink">
                {item.title}
              </th>
              <td>{item.body}</td>
              <td>
                <ul className="list-disc space-y-1 pl-4">
                  {(item.items ?? []).map((child) => (
                    <li key={child.title}>
                      <strong>{child.title}:</strong> {child.body}
                    </li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TreeView({ section }: { section: LearnSection }) {
  return (
    <div className="space-y-3">
      {section.items.map((item) => (
        <LearnBranch key={item.title} item={item} />
      ))}
    </div>
  );
}

function CardView({ section }: { section: LearnSection }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {section.items.map((item, index) => (
        <li key={item.title} className="rounded-xl border border-line bg-surface p-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-teal">
            {index + 1}
          </span>
          <h3 className="mt-1 text-base font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

function LessonsView({ section }: { section: LearnSection }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {section.items.map((item) => (
        <article key={item.title} className="card flex h-full flex-col">
          <h3 className="text-base font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-muted">{item.body}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3 text-xs">
            <VerificationBadge status="needs_verification" />
            <Link className="font-medium text-teal underline" to="/sources">
              Check sources
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function GlossaryView({ section }: { section: LearnSection }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {section.items.map((item) => (
        <div key={item.title} className="rounded-xl border border-line bg-surface p-4">
          <dt className="font-semibold text-ink">{item.title}</dt>
          <dd className="mt-1 text-sm leading-6 text-muted">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

function SectionBody({ section }: { section: LearnSection }) {
  switch (section.kind) {
    case 'dpsir':
      return <DpsirView section={section} />;
    case 'problem_tree':
    case 'objective_tree':
      return <TreeView section={section} />;
    case 'lessons':
      return <LessonsView section={section} />;
    case 'glossary':
      return <GlossaryView section={section} />;
    case 'layers':
      return <CardView section={section} />;
    default:
      return null;
  }
}

export default function Learn() {
  return (
    <>
      <PageHeader
        eyebrow="Learn"
        title="Understand the problem and the proposal"
        description="Explainers for the DPSIR framework, problem and objective trees, the five corridor layers, comparative lessons and the terms used on this site."
      >
        <p className="mt-5 max-w-3xl rounded-lg border border-line bg-surface p-3 text-sm leading-6 text-muted">
          This page introduces no new measurements. Figures shown elsewhere link to the{' '}
          <Link className="font-medium text-teal underline" to="/sources">
            source ledger
          </Link>
          . Comparative lessons are prompts for research, not findings.
        </p>
      </PageHeader>

      <div className="space-y-10">
        {learnSections.map((section) => (
          <section key={section.id} aria-labelledby={`section-${section.id}`}>
            <h2 id={`section-${section.id}`} className="text-2xl font-semibold text-ink">
              {section.title}
            </h2>
            <p className="mb-5 mt-2 max-w-3xl text-sm leading-6 text-muted">{section.summary}</p>
            <SectionBody section={section} />
          </section>
        ))}
      </div>
    </>
  );
}
