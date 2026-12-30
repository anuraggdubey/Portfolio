import { describe, expect, it } from 'vitest';
import { resumeUrl } from '@/lib/links';

describe('resume link', () => {
  it('points at the current Google Drive resume and opens in the browser', () => {
    expect(resumeUrl).toBe(
      'https://drive.google.com/file/d/1SbxeBQcL2ZP3b8zO_17U7oWuag29pI27/view?usp=drivesdk',
    );
    expect(resumeUrl).not.toMatch(/download/i);
  });
});
