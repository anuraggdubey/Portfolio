import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import OpenSourcePrs from '@/components/OpenSourcePrs';
import { openSourceMerged, otherMergedPullRequests } from '@/data/openSourcePrs';

describe('open source merged PRs', () => {
  it('keeps the snapshot consistent with the GitHub total', () => {
    expect(openSourceMerged.projects.map((project) => project.name)).toEqual([
      'NEAR Builders',
      'HydraDB',
      'AssemblyAI',
      'Headlamp',
      'Headlamp Plugins',
    ]);

    const projectTotal = openSourceMerged.projects.reduce((sum, project) => sum + project.mergedCount, 0);
    const otherTotal = otherMergedPullRequests.reduce((sum, repo) => sum + repo.count, 0);
    expect(projectTotal + otherTotal).toBe(openSourceMerged.totalMerged);
    expect(openSourceMerged.totalMerged).toBe(49);

    for (const project of openSourceMerged.projects) {
      expect(project.prs.length).toBeLessThanOrEqual(5);
      expect(project.prs.length).toBeLessThanOrEqual(Math.max(project.mergedCount, 0));
      expect(project.searchUrl).toContain('https://github.com/search?q=');
      expect(project.searchUrl).toContain('author%3Aanuraggdubey');
      expect(project.searchUrl).toContain('is%3Amerged');
      expect(project.searchUrl).toContain('type=pullrequests');
      for (const pr of project.prs) {
        expect(pr.url).toMatch(/^https:\/\/github\.com\/.+\/pull\/\d+$/);
        expect(pr.mergedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
      }
    }
  });

  it('expands a project row from the keyboard-accessible trigger', () => {
    render(<OpenSourcePrs />);

    expect(screen.getByRole('heading', { name: '49 PRs merged' })).toBeInTheDocument();

    const trigger = screen.getByRole('button', { name: /NEAR Builders/i });
    expect(trigger.tagName).toBe('BUTTON');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const panelId = trigger.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    const panel = document.getElementById(panelId!);
    expect(panel).not.toBeNull();

    const link = within(panel!).getByRole('link', { name: /guard tenant status transitions/i });
    expect(link).toHaveAttribute('href', 'https://github.com/NEARBuilders/citynode.app/pull/599');
    expect(within(panel!).getByText('citynode.app')).toBeInTheDocument();
    expect(within(panel!).getByText('Nov 27, 2026')).toBeInTheDocument();

    const all = within(panel!).getByRole('link', { name: 'View all PRs on GitHub' });
    expect(all).toHaveAttribute('href', expect.stringContaining('org%3ANEARBuilders'));

    expect(screen.getByRole('button', { name: /Headlamp Plugins/i })).toHaveAttribute('aria-expanded', 'false');
  });
});
