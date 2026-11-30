import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Home from '@/pages/Home';
import Dashboard from '@/pages/Dashboard';
import Sources from '@/pages/Sources';
import Explorer from '@/pages/Explorer';
import Phase0 from '@/pages/Phase0';
import Learn from '@/pages/Learn';

function renderPage(page: ReactNode) {
  return render(
    <MemoryRouter>
      <Suspense fallback={<div>Loading chart…</div>}>{page}</Suspense>
    </MemoryRouter>,
  );
}

describe('public evidence pages', () => {
  it('renders the home headline, navigation and sourced key figures', () => {
    renderPage(<Home />);
    expect(
      screen.getByRole('heading', { name: 'Make the river worth more alive than mined.' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explore the dashboard/i })).toBeInTheDocument();
    expect(screen.getByText(/About 52% of Ghana's gold in 2025/)).toBeInTheDocument();
    expect(screen.getAllByText('Verified').length).toBeGreaterThan(0);
  });

  it('renders dashboard filters and side-by-side conflicts', () => {
    renderPage(<Dashboard />);
    expect(
      screen.getByRole('heading', { name: /Evidence, with its limits shown/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/River or area/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Figures conflict. Do not choose one silently./i)).toHaveLength(2);
  });

  it('traps focus in the methods drawer and closes on Escape', () => {
    renderPage(<Dashboard />);
    fireEvent.click(screen.getByRole('button', { name: /Data and methods/i }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders the full source ledger', () => {
    renderPage(<Sources />);
    expect(screen.getByRole('heading', { name: /Every figure, traceable/i })).toBeInTheDocument();
    expect(screen.getByText(/Ghana denies illegal mining fight has failed/i)).toBeInTheDocument();
    expect(screen.getAllByText('Needs verification').length).toBeGreaterThan(0);
  });

  it('labels the Explorer as illustrative and explains the stop rule', () => {
    renderPage(<Explorer />);
    expect(
      screen.getByRole('heading', { name: /Test the site-selection method/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/ILLUSTRATIVE – not real measurements/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/correct result is to stop or redirect/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Weights are set by an expert panel in the real project/i),
    ).toBeInTheDocument();
  });

  it('renders nine research packages and four decision gates', () => {
    renderPage(<Phase0 />);
    expect(
      screen.getByRole('heading', { name: /Research first. Gates before any pilot./i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/^Package [1-9]$/)).toHaveLength(9);
    expect(screen.getByText('After survey')).toBeInTheDocument();
    expect(screen.getByText('After pilot')).toBeInTheDocument();
  });

  it('renders Learn explainers and glossary terms', () => {
    renderPage(<Learn />);
    expect(
      screen.getByRole('heading', { name: /Understand the problem and the proposal/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /DPSIR applied to galamsey/i })).toBeInTheDocument();
    expect(screen.getByText('NTU')).toBeInTheDocument();
  });
});
