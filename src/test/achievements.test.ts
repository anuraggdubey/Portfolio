import { describe, expect, it } from 'vitest';
import { achievements } from '@/data/achievements';

describe('portfolio achievements', () => {
  it('features the OpenAI Codex selection once and links to the acceptance proof', () => {
    const codexEntries = achievements.filter(
      ({ title }) => title === 'Selected for Codex for Open Source',
    );

    expect(codexEntries).toHaveLength(1);
    expect(achievements[1]).toBe(codexEntries[0]);
    expect(codexEntries[0]).toMatchObject({
      org: 'OpenAI',
      tag: 'Selected',
      link: '/proof/codex-open-source-proof.png',
      linkLabel: 'View proof',
    });
  });

  it('links the Stellar top 2 win to the leaderboard proof', () => {
    const stellarEntries = achievements.filter(
      ({ title }) => title === 'Top 2 in Stellar Developers Program',
    );

    expect(stellarEntries).toHaveLength(1);
    expect(achievements[0]).toBe(stellarEntries[0]);
    expect(stellarEntries[0]).toMatchObject({
      org: 'Stellar Developers Program',
      tag: 'Top 2 of 5,000+',
      link: '/proof/stellar-top-2-proof.jpg',
      linkLabel: 'View proof',
    });
  });

  it('lists the Bitcoin Foundation 1x grant for Restore Grill once', () => {
    const grantEntries = achievements.filter(
      ({ title }) => title === '1x Grant Recipient',
    );

    expect(grantEntries).toHaveLength(1);
    expect(grantEntries[0]).toMatchObject({
      org: 'Bitcoin Foundation',
      tag: '$500 Grant',
      image: '/logos/bitcoin.svg',
    });
    expect(grantEntries[0].desc).toContain('Restore Grill');
    expect(grantEntries[0].desc).toContain('$500');
    expect(grantEntries[0].link).toBeUndefined();
    expect(grantEntries[0].linkLabel).toBeUndefined();
  });
});
