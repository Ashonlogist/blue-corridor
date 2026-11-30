import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="container-page grid gap-8 py-10 md:grid-cols-3">
        <div>
          <h2 className="text-sm font-bold text-river">Blue Corridor</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Student research and civic strategy for an evidence-first river corridor proposal.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-river">Check the work</h2>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            <li>
              <Link className="hover:text-teal" to="/sources">
                Sources and methods
              </Link>
            </li>
            <li>
              <Link className="hover:text-teal" to="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <Link className="hover:text-teal" to="/phase0">
                Phase 0 decision gates
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-river">Contact</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Contact placeholder — maintainer details will be added after institutional review. Use
            the forms on this site for private submissions.
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page py-5 text-xs leading-5 text-muted">
          <p>
            <strong>Disclaimer:</strong> Student research project. This is a proposed strategy, not
            an implemented programme. Illustrative model outputs are not real measurements.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} Blue Corridor student research project.
          </p>
        </div>
      </div>
    </footer>
  );
}
