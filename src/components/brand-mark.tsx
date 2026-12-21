export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`grid size-11 shrink-0 place-items-center rounded-full ${inverse ? "bg-leaf text-forest" : "bg-forest text-leaf"}`} aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 17.5h18l-3.2 4.1H8.2L5 17.5Z" fill="currentColor" />
        <path d="M9 13.5h10l1.8 4H7.2l1.8-4Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 6h7v7.5h-7V6Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 24c2.1-1.5 4.1-1.5 6.2 0 2.1-1.5 4.1-1.5 6.2 0 2.1-1.5 4.1-1.5 6.2 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}
