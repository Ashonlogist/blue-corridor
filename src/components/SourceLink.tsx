import type { ReactNode } from 'react';

interface SourceLinkProps {
  href: string;
  children?: ReactNode;
  className?: string;
}

export function SourceLink({ href, children, className = '' }: SourceLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`font-medium text-teal underline decoration-teal/40 underline-offset-2 hover:decoration-teal ${className}`}
    >
      {children ?? 'View source'}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
