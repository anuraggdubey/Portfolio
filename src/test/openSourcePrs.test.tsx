import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import OpenSourcePrs from '@/components/OpenSourcePrs';
import { projects, totalMerged } from '@/data/openSourcePrs';

describe('open source merged PRs', () => {
  it('counts each verified pull request once', () => {
    const urls = projects.flatMap(project => project.prs.map(pr => pr.url));
    expect(new Set(urls).size).toBe(totalMerged);
    expect(totalMerged).toBe(47);
  });

  it('ranks the featured projects by merge count and reveals their PRs on demand', () => {
    render(<OpenSourcePrs />);
    expect(screen.getByRole('heading', { name: '100+ PRs merged on GitHub' })).toBeVisible();
    expect(screen.getByText('47 merges across 6 featured projects')).toBeVisible();
    expect(screen.getAllByRole('button').map(button => button.textContent)).toEqual([
      'NEAR Builders27 merged', 'AssemblyAI7 merged', 'Headlamp5 merged',
      'Jitsi Meet4 merged', 'HydraDB2 merged', 'Uber CausalML2 merged',
    ]);
    expect(screen.queryByRole('button', { name: /Extents/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Jitsi Meet/ }));
    const jitsi = screen.getByRole('region', { name: /Jitsi Meet/ });
    expect(within(jitsi).getAllByRole('link')).toHaveLength(4);
    expect(within(jitsi).getByRole('link', { name: /count unread messages/ }))
      .toHaveAttribute('href', 'https://github.com/jitsi/jitsi-meet/pull/18845');

    fireEvent.click(screen.getByRole('button', { name: /HydraDB/ }));
    const hydra = screen.getByRole('region', { name: /HydraDB/ });
    expect(within(hydra).getAllByRole('link')).toHaveLength(2);
    expect(within(hydra).getByRole('link', { name: /backdated decision/ }))
      .toHaveAttribute('href', 'https://github.com/hydra-db/selfgraph/pull/1746');

    fireEvent.click(screen.getByRole('button', { name: /Uber CausalML/ }));
    const causalml = screen.getByRole('region', { name: /Uber CausalML/ });
    expect(within(causalml).getAllByRole('link')).toHaveLength(2);
    expect(within(causalml).getByRole('link', { name: /Reset X-learner propensities/ }))
      .toHaveAttribute('href', 'https://github.com/uber/causalml/pull/1129');
    expect(within(causalml).getByRole('link', { name: /Keep pandas column names/ }))
      .toHaveAttribute('href', 'https://github.com/uber/causalml/pull/1125');
  });
});
