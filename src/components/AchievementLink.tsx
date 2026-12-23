import { ExternalLink } from 'lucide-react';
import { isExternalHref } from '@/lib/links';

type AchievementLinkProps = {
  href: string;
  label?: string;
};

const AchievementLink = ({ href, label }: AchievementLinkProps) => {
  const external = isExternalHref(href);
  const title = label || 'View link';

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
      title={title}
      aria-label={title}
    >
      <ExternalLink className="h-3.5 w-3.5" />
    </a>
  );
};

export default AchievementLink;
