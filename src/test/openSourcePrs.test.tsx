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

const projectById = (id: string) => {
  const project = projects.find(entry => entry.id === id);
  if (!project) throw new Error(`Missing featured project ${id}`);
  return project;
};

describe('open source merged PRs', () => {
  it('counts each verified pull request once', () => {
    const urls = projects.flatMap(project => project.prs.map(pr => pr.url));
    expect(new Set(urls).size).toBe(totalMerged);
    expect(totalMerged).toBeGreaterThanOrEqual(65);
    expect(projectById('jitsi').prs.length).toBeGreaterThanOrEqual(8);
    expect(projectById('assemblyai').prs.length).toBeGreaterThanOrEqual(18);
    expect(projectById('hydra-db').prs.length).toBeGreaterThanOrEqual(3);
    expect(projectById('uber-causalml').prs.length).toBeGreaterThanOrEqual(4);
    expect(projectById('kubernetes-sigs').prs.length).toBeGreaterThanOrEqual(9);
  });

  it('ranks the featured projects by merge count and reveals their PRs on demand', () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('offline'))));
    render(<OpenSourcePrs />);
    expect(screen.getByRole('heading', { name: '100+ PRs merged on GitHub' })).toBeVisible();
    expect(screen.getByText(`${totalMerged} merges across ${projects.length} featured projects`)).toBeVisible();
    expect(screen.getAllByRole('button').map(button => button.textContent)).toEqual(
      projects.map(project => `${project.name}${project.prs.length} merged`),
    );
    expect(screen.queryByRole('button', { name: /Extents/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Jitsi Meet/ }));
    const jitsi = screen.getByRole('region', { name: /Jitsi Meet/ });
    expect(within(jitsi).getAllByRole('link')).toHaveLength(projectById('jitsi').prs.length);
    expect(within(jitsi).getByRole('link', { name: /dial-in page/ }))
      .toHaveAttribute('href', 'https://github.com/jitsi/jitsi-meet/pull/18898');

    fireEvent.click(screen.getByRole('button', { name: /HydraDB/ }));
    const hydra = screen.getByRole('region', { name: /HydraDB/ });
    expect(within(hydra).getAllByRole('link')).toHaveLength(projectById('hydra-db').prs.length);
    expect(within(hydra).getByRole('link', { name: /historical source counts/ }))
      .toHaveAttribute('href', 'https://github.com/hydra-db/selfgraph/pull/1894');

    fireEvent.click(screen.getByRole('button', { name: /Uber CausalML/ }));
    const causalml = screen.getByRole('region', { name: /Uber CausalML/ });
    expect(within(causalml).getAllByRole('link')).toHaveLength(projectById('uber-causalml').prs.length);
    expect(within(causalml).getByRole('link', { name: /R-learner bootstrap/ }))
      .toHaveAttribute('href', 'https://github.com/uber/causalml/pull/1184');
    expect(within(causalml).getByRole('link', { name: /X-learner propensity/ }))
      .toHaveAttribute('href', 'https://github.com/uber/causalml/pull/1183');

    fireEvent.click(screen.getByRole('button', { name: /AssemblyAI/ }));
    const assembly = screen.getByRole('region', { name: /AssemblyAI/ });
    expect(within(assembly).getAllByRole('link')).toHaveLength(projectById('assemblyai').prs.length);
    expect(within(assembly).getByRole('link', { name: /redacted audio file/ }))
      .toHaveAttribute('href', 'https://github.com/AssemblyAI/assemblyai-mcp/pull/171');
  }, 10_000);

  it('replaces the static snapshot when the live GitHub feed returns newer featured merges', async () => {
    const extra = {
      title: 'docs: newly merged Jitsi follow-up',
      url: 'https://github.com/jitsi/jitsi-meet/pull/18999',
      mergedAt: '2026-12-24T12:00:00Z',
    };
    const live = buildOpenSourcePayload(
      groupMergedPullRequests([
        ...projectById('jitsi').prs,
        extra,
      ]),
      'github',
    );

    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({
      ok: true,
      json: async () => live,
    })));

    render(<OpenSourcePrs />);
    const nextCount = projectById('jitsi').prs.length + 1;
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Jitsi Meet/ })).toHaveTextContent(`${nextCount} merged`);
    });
    fireEvent.click(screen.getByRole('button', { name: /Jitsi Meet/ }));
    expect(screen.getByRole('link', { name: /newly merged Jitsi follow-up/ }))
      .toHaveAttribute('href', extra.url);
  });

  it('keeps newly fetched merges when a later response is missing them', async () => {
    const extra = {
      title: 'backend: newly merged Headlamp follow-up',
      url: 'https://github.com/kubernetes-sigs/headlamp/pull/9999',
      mergedAt: '2026-12-30T14:00:00Z',
    };
    const live = buildOpenSourcePayload(
      groupMergedPullRequests([
        ...projectById('kubernetes-sigs').prs,
        extra,
      ]),
      'github',
    );
    const stale = buildOpenSourcePayload(null, 'fallback');
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => live })
      .mockResolvedValueOnce({ ok: true, json: async () => stale });

    vi.stubGlobal('fetch', fetchMock);
    render(<OpenSourcePrs />);

    const nextCount = projectById('kubernetes-sigs').prs.length + 1;
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Headlamp \/ Kubernetes/ })).toHaveTextContent(`${nextCount} merged`);
    });

    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
    document.dispatchEvent(new Event('visibilitychange'));
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });
    expect(screen.getByRole('button', { name: /Headlamp \/ Kubernetes/ })).toHaveTextContent(`${nextCount} merged`);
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
    expect(jitsi?.prs.length).toBe(projectById('jitsi').prs.length);
    expect(merged[0].prs.length).toBeGreaterThanOrEqual(merged[1].prs.length);
  });
});
