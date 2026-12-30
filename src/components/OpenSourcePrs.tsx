import { useEffect, useState } from 'react';
import { ArrowUpRight, GitMerge } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { projects as fallbackProjects, type MergedPullRequest } from '@/data/openSourcePrs';
import {
  isOpenSourcePrsPayload,
  mergeWithFallback,
  type FeaturedProject,
  type OpenSourcePrsPayload,
} from '@/lib/featuredOpenSource';

const dateFormat = new Intl.DateTimeFormat('en', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});
const REFRESH_MS = 5 * 60 * 1000;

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

function currentPayload(projects: FeaturedProject[]): OpenSourcePrsPayload {
  return {
    projects,
    totalMerged: projects.reduce((total, project) => total + project.prs.length, 0),
    source: 'fallback',
    updatedAt: '',
  };
}

export default function OpenSourcePrs({ className = 'mt-10' }: { className?: string }) {
  const [projects, setProjects] = useState<FeaturedProject[]>(fallbackProjects);
  const totalMerged = projects.reduce((total, project) => total + project.prs.length, 0);

  useEffect(() => {
    let cancelled = false;

    const applyPayload = (payload: unknown) => {
      if (cancelled || !isOpenSourcePrsPayload(payload) || payload.projects.length === 0) return;
      setProjects((current) => mergeWithFallback(payload.projects, currentPayload(current)));
    };

    const load = () => {
      fetch('/api/open-source-prs', { cache: 'no-store' })
        .then((response) => (response.ok ? response.json() : Promise.reject()))
        .then(applyPayload)
        .catch(() => {
          /* keep the verified snapshot if the live feed is unavailable */
        });
    };

    load();
    const interval = window.setInterval(load, REFRESH_MS);
    const onVisible = () => {
      if (document.visibilityState === 'visible') load();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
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
