import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="mb-8 border-b border-line pb-6">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 max-w-4xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{description}</p>
      ) : null}
      {children}
    </section>
  );
}
