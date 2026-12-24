import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import OpenSourcePrs from '@/components/OpenSourcePrs';
import { projects, totalMerged } from '@/data/openSourcePrs';
import {
  buildOpenSourcePayload,
  groupMergedPullRequests,
  mergeWithFallback,
} from '@/lib/featuredOpenSource';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('open source merged PRs', () => {
  it('counts each verified pull request once', () => {
    const urls = projects.flatMap(project => project.prs.map(pr => pr.url));
    expect(new Set(urls).size).toBe(totalMerged);
    expect(totalMerged).toBe(51);
  });

  it('ranks the featured projects by merge count and reveals their PRs on demand', () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('offline'))));
    render(<OpenSourcePrs />);
    expect(screen.getByRole('heading', { name: '100+ PRs merged on GitHub' })).toBeVisible();
    expect(screen.getByText('51 merges across 6 featured projects')).toBeVisible();
    expect(screen.getAllByRole('button').map(button => button.textContent)).toEqual([
      'NEAR Builders27 merged', 'Jitsi Meet8 merged', 'AssemblyAI7 merged',
      'Headlamp / Kubernetes5 merged', 'HydraDB2 merged', 'Uber CausalML2 merged',
    ]);
    expect(screen.queryByRole('button', { name: /Extents/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Jitsi Meet/ }));
    const jitsi = screen.getByRole('region', { name: /Jitsi Meet/ });
    expect(within(jitsi).getAllByRole('link')).toHaveLength(8);
    expect(within(jitsi).getByRole('link', { name: /dial-in page/ }))
      .toHaveAttribute('href', 'https://github.com/jitsi/jitsi-meet/pull/18898');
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

  it('replaces the static snapshot when the live GitHub feed returns newer featured merges', async () => {
    const live = buildOpenSourcePayload(
      groupMergedPullRequests([
        {
          title: 'fix(chat): count unread messages while other tabs are open',
          url: 'https://github.com/jitsi/jitsi-meet/pull/18845',
          mergedAt: '2026-12-18T23:29:15Z',
        },
        {
          title: 'docs: newly merged Jitsi follow-up',
          url: 'https://github.com/jitsi/jitsi-meet/pull/18999',
          mergedAt: '2026-12-24T12:00:00Z',
        },
      ]),
      'github',
    );

    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({
      ok: true,
      json: async () => live,
    })));

    render(<OpenSourcePrs />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Jitsi Meet/ })).toHaveTextContent('9 merged');
    });
    fireEvent.click(screen.getByRole('button', { name: /Jitsi Meet/ }));
    expect(screen.getByRole('link', { name: /newly merged Jitsi follow-up/ }))
      .toHaveAttribute('href', 'https://github.com/jitsi/jitsi-meet/pull/18999');
  });
});

describe('featured GitHub grouping', () => {
  it('groups merged PRs into featured projects and ignores unrelated repositories', () => {
    const grouped = groupMergedPullRequests([
      {
        title: 'Jitsi one',
        url: 'https://github.com/jitsi/jitsi-meet/pull/1',
        mergedAt: '2026-12-24T00:00:00Z',
      },
      {
        title: 'Headlamp one',
        url: 'https://github.com/kubernetes-sigs/headlamp/pull/2',
        mergedAt: '2026-12-23T00:00:00Z',
      },
      {
        title: 'Unrelated',
        url: 'https://github.com/someone/else/pull/3',
        mergedAt: '2026-12-22T00:00:00Z',
      },
    ]);

    expect(grouped.find(project => project.id === 'jitsi')?.prs).toHaveLength(1);
    expect(grouped.find(project => project.id === 'kubernetes-sigs')?.name).toBe('Headlamp / Kubernetes');
    expect(grouped.find(project => project.id === 'kubernetes-sigs')?.prs).toHaveLength(1);
    expect(grouped.flatMap(project => project.prs).map(pr => pr.url)).not.toContain('https://github.com/someone/else/pull/3');
  });

  it('keeps fallback PRs when live GitHub data is missing a featured merge', () => {
    const merged = mergeWithFallback([
      {
        id: 'jitsi',
        name: 'Jitsi Meet',
        prs: [{
          title: 'fix(invite): resolve the dial-in page against the meeting URL',
          url: 'https://github.com/jitsi/jitsi-meet/pull/18898',
          mergedAt: '2026-12-24T00:05:38Z',
        }],
      },
    ]);
    const jitsi = merged.find(project => project.id === 'jitsi');
    expect(jitsi?.prs.length).toBe(8);
    expect(merged[0].id).toBe('nearbuilders');
    expect(merged[1].id).toBe('jitsi');
  });
});
