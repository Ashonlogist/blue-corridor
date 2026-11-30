import { Link, NavLink } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/explorer', label: 'Explorer' },
  { to: '/phase0', label: 'Phase 0' },
  { to: '/voices', label: 'Voices' },
  { to: '/learn', label: 'Learn' },
  { to: '/sources', label: 'Sources' },
  { to: '/contribute', label: 'Contribute' },
];

function RiverBoatLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 40" className="h-9 w-12 shrink-0">
      <path
        d="M2 28c8-5 15 5 23 0s15 5 29-2"
        fill="none"
        stroke="rgb(var(--river))"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M2 35c8-5 15 5 23 0s15 5 29-2"
        fill="none"
        stroke="rgb(var(--teal))"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path d="M17 22h23l-4 6H21Z" fill="rgb(var(--river))" />
      <path d="M28 21V7l12 14Z" fill="rgb(var(--teal))" />
      <path d="M26 7v14H16Z" fill="rgb(var(--accent))" opacity="0.9" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="container-page flex items-center justify-between gap-3 py-3">
        <Link to="/" className="flex items-center gap-3 rounded-md" aria-label="Blue Corridor home">
          <RiverBoatLogo />
          <span>
            <span className="block text-base font-bold leading-none tracking-tight text-river">
              Blue Corridor
            </span>
            <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-muted">
              Ankobra research
            </span>
          </span>
        </Link>
        <ThemeToggle />
      </div>
      <nav aria-label="Primary navigation" className="border-t border-line/70">
        <div className="container-page flex gap-1 overflow-x-auto py-2 text-sm">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `whitespace-nowrap rounded-md px-3 py-2 font-medium ${
                isActive ? 'bg-river text-white' : 'text-muted hover:bg-surface hover:text-ink'
              }`
            }
          >
            Home
          </NavLink>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-md px-3 py-2 font-medium ${
                  isActive ? 'bg-river text-white' : 'text-muted hover:bg-surface hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
