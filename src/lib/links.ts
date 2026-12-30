export const resumeUrl =
  'https://drive.google.com/file/d/1SbxeBQcL2ZP3b8zO_17U7oWuag29pI27/view?usp=drivesdk';

export function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}
