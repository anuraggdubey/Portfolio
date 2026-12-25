import { useEffect, useState } from 'react';
import { ArrowUpRight, GitMerge } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { projects as fallbackProjects, totalMerged as fallbackTotal, type MergedPullRequest } from '@/data/openSourcePrs';
import { isOpenSourcePrsPayload, type FeaturedProject } from '@/lib/featuredOpenSource';

const dateFormat = new Intl.DateTimeFormat('en', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

function PullRequestLink({ pr }: { pr: MergedPullRequest }) {
  const [, , repo, , number] = new URL(pr.url).pathname.split('/');
  return (
    <li>
      <a href={pr.url} target="_blank" rel="noopener noreferrer"
        className="group flex items-start gap-3 rounded-lg px-3 py-3 hover:bg-foreground/[0.04] focus-visible:outline-brand">
        <GitMerge aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand" />
        <span className="min-w-0 flex-1">
          <span className="block break-words text-sm leading-relaxed group-hover:underline">{pr.title}</span>
          <span className="mt-1 flex flex-wrap gap-x-3 text-xs leading-relaxed text-muted-foreground">
            <span>{repo} #{number}</span>
            <time dateTime={pr.mergedAt}>{dateFormat.format(new Date(pr.mergedAt))}</time>
          </span>
        </span>
        <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand" />
      </a>
    </li>
  );
}

export default function OpenSourcePrs({ className = 'mt-10' }: { className?: string }) {
  const [projects, setProjects] = useState<FeaturedProject[]>(fallbackProjects);
  const [totalMerged, setTotalMerged] = useState(fallbackTotal);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/open-source-prs')
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((payload: unknown) => {
        if (cancelled || !isOpenSourcePrsPayload(payload) || payload.projects.length === 0) return;
        // Keep the higher verified count if a later fallback would otherwise rewind the list.
        setProjects((current) => {
          const currentTotal = current.reduce((total, project) => total + project.prs.length, 0);
          return payload.totalMerged < currentTotal ? current : payload.projects;
        });
        setTotalMerged((currentTotal) => (payload.totalMerged < currentTotal ? currentTotal : payload.totalMerged));
      })
      .catch(() => {
        /* keep the verified static snapshot if the live feed is unavailable */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="open-source-prs" aria-label="Merged pull requests" className={className}>
      <h3 className="font-body text-sm font-normal">
        100+ PRs merged on GitHub
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">{totalMerged} merges across {projects.length} featured projects</p>
      <Accordion type="multiple" className="mt-5 space-y-1">
        {projects.map((project) => (
          <AccordionItem key={project.id} value={project.id} className="rounded-xl border-0 data-[state=open]:bg-foreground/[0.035]">
            <AccordionTrigger className="gap-3 rounded-xl px-4 py-3 text-left font-body text-base font-normal hover:bg-foreground/[0.04] hover:text-brand hover:no-underline">
              <span className="min-w-0 break-words">{project.name}</span>
              <span className="ml-auto shrink-0 text-xs tabular-nums text-muted-foreground">{project.prs.length} merged</span>
            </AccordionTrigger>
            <AccordionContent className="px-2 pb-2">
              <ul className="font-body font-normal">
                {project.prs.map((pr) => <PullRequestLink key={pr.url} pr={pr} />)}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <a href="https://github.com/anuraggdubey" target="_blank" rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-normal text-background transition-opacity hover:opacity-80">
        Explore my GitHub <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </a>
    </section>
  );
}
