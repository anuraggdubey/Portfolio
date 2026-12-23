import { describe, expect, it } from 'vitest';
import { achievements } from '@/data/achievements';

describe('portfolio achievements', () => {
  it('features the OpenAI Codex selection once and links to the official program', () => {
    const codexEntries = achievements.filter(
      ({ title }) => title === 'Selected for Codex for Open Source',
    );

    expect(codexEntries).toHaveLength(1);
    expect(achievements[1]).toBe(codexEntries[0]);
    expect(codexEntries[0]).toMatchObject({
      org: 'OpenAI',
      tag: 'Selected',
      link: 'https://developers.openai.com/community/codex-for-oss',
    });
  });

  it('lists the Waterfall Fund 1x grant for Restore Grill once', () => {
    const grantEntries = achievements.filter(
      ({ title }) => title === '1x Grant Recipient',
    );

    expect(grantEntries).toHaveLength(1);
    expect(grantEntries[0]).toMatchObject({
      org: 'Waterfall Fund',
      tag: '$500 Grant',
      link: 'https://restorexgrill.vercel.app',
      linkLabel: 'Open Restore Grill',
    });
    expect(grantEntries[0].desc).toContain('Restore Grill');
    expect(grantEntries[0].desc).toContain('$500');
  });
});
