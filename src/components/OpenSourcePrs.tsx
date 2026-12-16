import { ArrowUpRight } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { openSourceMerged, type MergedPullRequest } from '@/data/openSourcePrs';

type OpenSourcePrsProps = {
  className?: string;
};

const formatMergedDate = (iso: string) => {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

const PullRequestLink = ({ pr }: { pr: MergedPullRequest }) => (
  <li>
    <a
      href={pr.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-lg px-2 py-2 transition-colors hover:bg-foreground/[0.04]"
    >
      <span className="block text-[13px] font-medium leading-snug text-foreground transition-colors group-hover:text-brand sm:text-[14px]">
        {pr.title}
      </span>
      <span className="mt-1 flex items-baseline justify-between gap-3 font-mono text-[10px] tracking-wide text-muted-foreground">
        <span className="min-w-0 truncate">{pr.repo}</span>
        <time dateTime={pr.mergedAt.slice(0, 10)} className="shrink-0">
          {formatMergedDate(pr.mergedAt)}
        </time>
      </span>
    </a>
  </li>
);

const OpenSourcePrs = ({ className = 'mt-7 border-t border-border/70 pt-6' }: OpenSourcePrsProps) => {
  const { totalMerged, projects } = openSourceMerged;

  return (
    <div id="open-source-prs" className={className}>
      <h3 className="t-heading">
        <span className="tabular-nums text-brand">{totalMerged}</span> PRs merged
      </h3>
      <p className="t-sub mt-1">
        Across other people's open-source repos. The rows are the main projects. A few more merges sit in the total.
      </p>

      <Accordion type="multiple" className="mt-4 border-t border-border/80">
        {projects.map((project) => (
          <AccordionItem key={project.id} value={project.id} className="border-border/80">
            <AccordionTrigger
              className="-mx-2 gap-3 rounded-lg px-2 py-3 text-left text-[14px] font-semibold tracking-tight text-foreground transition-colors hover:bg-foreground/[0.04] hover:no-underline sm:text-[15px] [&>svg]:h-3.5 [&>svg]:w-3.5 [&>svg]:text-muted-foreground"
            >
              <span className="min-w-0">{project.name}</span>
              <span className="ml-auto shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {project.mergedCount} merged
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              {project.prs.length > 0 ? (
                <ul className="flex flex-col">
                  {project.prs.map((pr) => (
                    <PullRequestLink key={pr.url} pr={pr} />
                  ))}
                </ul>
              ) : (
                <p className="px-2 text-[13px] leading-relaxed text-muted-foreground">No merged pull requests yet.</p>
              )}
              <a
                href={project.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group ml-2 mt-2 inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-3 py-1.5 text-[12px] font-medium text-foreground/80 transition-colors duration-300 hover:border-brand/40 hover:text-foreground"
              >
                View all PRs on GitHub
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default OpenSourcePrs;
