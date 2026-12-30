import { Award, ChevronDown } from 'lucide-react';
import { ambassadorOrganizations } from '@/data/ambassadors';

const AmbassadorSection = () => (
  <details className="group rounded-lg border border-border bg-card/30">
    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2.5 rounded-lg px-3 py-2.5 text-foreground transition-colors hover:bg-secondary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card">
        <Award className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 text-[15px] font-semibold tracking-tight">Ambassador</span>
      <ChevronDown
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
      />
    </summary>
    <ul className="space-y-3 border-t border-border/70 px-3 py-3" aria-label="Ambassador organizations">
      {ambassadorOrganizations.map(({ name, detail }) => (
        <li key={name} className="pl-[42px]">
          <p className="text-[13px] font-semibold leading-5 text-foreground">{name}</p>
          <p className="text-[12px] leading-5 text-muted-foreground">{detail}</p>
        </li>
      ))}
    </ul>
  </details>
);

export default AmbassadorSection;
