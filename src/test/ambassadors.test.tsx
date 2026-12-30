import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import AmbassadorSection from '@/components/AmbassadorSection';
import Hero from '@/components/sections/Hero';

vi.mock('@/components/ContourBand', () => ({ default: () => null }));

describe('ambassador affiliations', () => {
  it('identifies both communities in the hero', () => {
    render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Hero /></MemoryRouter>);
    expect(screen.getByText('Ambassador: Stellar & Midnight')).toBeInTheDocument();
    expect(screen.queryByText('Stellar Ambassador India')).not.toBeInTheDocument();
  });

  it('reveals both organizations when the ambassador dropdown is opened', () => {
    render(<AmbassadorSection />);
    const summary = screen.getByText('Ambassador', { selector: 'summary > span' });
    const details = summary.closest('details');
    expect(details).not.toHaveAttribute('open');

    fireEvent.click(summary);
    expect(details).toHaveAttribute('open');
    expect(screen.getByText('Stellar')).toBeInTheDocument();
    expect(screen.getByText('India Ambassador')).toBeInTheDocument();
    expect(screen.getByText('Midnight')).toBeInTheDocument();

    fireEvent.click(summary);
    expect(details).not.toHaveAttribute('open');
  });
});
