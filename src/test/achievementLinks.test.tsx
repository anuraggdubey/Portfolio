import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AchievementLink from '@/components/AchievementLink';
import { isExternalHref } from '@/lib/links';

describe('achievement proof links', () => {
  it('treats http(s) URLs as external and site paths as internal', () => {
    expect(isExternalHref('https://github.com/anuraggdubey/Execra6')).toBe(true);
    expect(isExternalHref('http://example.com')).toBe(true);
    expect(isExternalHref('/proof/stellar-top-2-proof.jpg')).toBe(false);
    expect(isExternalHref('/proof/codex-open-source-proof.png')).toBe(false);
  });

  it('opens internal proof images in the same tab and external links in a new tab', () => {
    const { rerender } = render(
      <AchievementLink href="/proof/stellar-top-2-proof.jpg" label="View proof" />,
    );

    const proofLink = screen.getByRole('link', { name: 'View proof' });
    expect(proofLink).toHaveAttribute('href', '/proof/stellar-top-2-proof.jpg');
    expect(proofLink).not.toHaveAttribute('target');
    expect(proofLink).not.toHaveAttribute('rel');

    rerender(
      <AchievementLink href="/proof/codex-open-source-proof.png" label="View proof" />,
    );

    const codexProof = screen.getByRole('link', { name: 'View proof' });
    expect(codexProof).toHaveAttribute('href', '/proof/codex-open-source-proof.png');
    expect(codexProof).not.toHaveAttribute('target');

    rerender(
      <AchievementLink href="https://github.com/anuraggdubey/Execra6" label="View Execra6" />,
    );

    const externalLink = screen.getByRole('link', { name: 'View Execra6' });
    expect(externalLink).toHaveAttribute('href', 'https://github.com/anuraggdubey/Execra6');
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
