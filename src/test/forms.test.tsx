import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { MistakeReportForm } from '@/components/MistakeReportForm';
import Contribute from '@/pages/Contribute';
import Voices from '@/pages/Voices';

describe('Netlify forms', () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('submits a voices statement without contact details', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Voices />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByLabelText(/Your statement/i),
      'River access must be measured before any pilot starts.',
    );
    await user.type(
      screen.getByLabelText(/what would make a corridor/i),
      'Independent monitoring and clear local oversight.',
    );
    await user.click(screen.getByRole('checkbox', { name: /I understand/i }));
    await user.click(screen.getByRole('button', { name: /Send for moderation/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock.mock.calls[0][1].method).toBe('POST');
    expect(fetchMock.mock.calls[0][1].body).toContain('form-name=voices');
    expect(await screen.findByRole('status')).toHaveTextContent(/Received for moderation/i);
  });

  it('rejects a voices statement containing an email address', async () => {
    render(
      <MemoryRouter>
        <Voices />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/Your statement/i), {
      target: { value: 'Contact me at test@example.com about this river.' },
    });
    fireEvent.change(screen.getByLabelText(/what would make a corridor/i), {
      target: { value: 'Independent monitoring and clear local oversight.' },
    });
    fireEvent.click(screen.getByRole('checkbox', { name: /I understand/i }));
    fireEvent.click(screen.getByRole('button', { name: /Send for moderation/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /Do not include emails, phone numbers or links/i,
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('prefills a mistake report from a claim link', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter
        initialEntries={['/sources?report=src-1&claim=Test%20claim#mistake-report-form']}
      >
        <MistakeReportForm />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Reporting:/i)).toHaveTextContent('Test claim');
    await user.type(
      screen.getByLabelText(/What is wrong/i),
      'The date should be checked against the original PDF.',
    );
    await user.click(screen.getByRole('button', { name: /Send correction/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock.mock.calls[0][1].body).toContain('form-name=mistake-report');
    expect(fetchMock.mock.calls[0][1].body).toContain('source_id=src-1');
    expect(await screen.findByRole('status')).toHaveTextContent(/maintainer will review/i);
  });

  it('submits a contribution and does not collect contact fields', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Contribute />
      </MemoryRouter>,
    );

    expect(screen.queryByLabelText(/email/i)).not.toBeInTheDocument();
    await user.type(
      screen.getByLabelText(/What can you contribute/i),
      'I can share a public hydrology report for review.',
    );
    await user.click(screen.getByRole('button', { name: /Send contribution/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock.mock.calls[0][1].body).toContain('form-name=contribution');
    expect(await screen.findByRole('status')).toHaveTextContent(/queued for review/i);
  });
});
