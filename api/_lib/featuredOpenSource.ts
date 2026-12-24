import {
  featuredProjects as fallbackProjects,
  type FeaturedProject,
  type MergedPullRequest,
} from './openSourcePrsData.js';

export type { FeaturedProject, MergedPullRequest };

export type OpenSourcePrsPayload = {
  projects: FeaturedProject[];
  totalMerged: number;
  source: 'github' | 'fallback';
  updatedAt: string;
};

export const GITHUB_USERNAME = 'anuraggdubey';
export const MERGED_PR_SEARCH_QUERY = `author:${GITHUB_USERNAME} is:pr is:merged -user:${GITHUB_USERNAME}`;

type FeaturedMatcher = {
  id: string;
  name: string;
  matches: (owner: string, repo: string) => boolean;
};

const ownerIs = (expected: string) => (owner: string) => owner.toLowerCase() === expected;

/** Featured buckets shown on the portfolio. New merges in these orgs/repos appear automatically. */
export const featuredMatchers: FeaturedMatcher[] = [
  { id: 'nearbuilders', name: 'NEAR Builders', matches: ownerIs('nearbuilders') },
  { id: 'jitsi', name: 'Jitsi Meet', matches: ownerIs('jitsi') },
  { id: 'assemblyai', name: 'AssemblyAI', matches: ownerIs('assemblyai') },
  {
    id: 'kubernetes-sigs',
    name: 'Headlamp / Kubernetes',
    matches: (owner) => {
      const normalized = owner.toLowerCase();
      return normalized === 'kubernetes-sigs' || normalized === 'kubernetes';
    },
  },
  { id: 'hydra-db', name: 'HydraDB', matches: ownerIs('hydra-db') },
  {
    id: 'uber-causalml',
    name: 'Uber CausalML',
    matches: (owner, repo) => owner.toLowerCase() === 'uber' && repo.toLowerCase() === 'causalml',
  },
];

export function parseGithubRepo(url: string): { owner: string; repo: string } | null {
  try {
    const [owner, repo] = new URL(url).pathname.split('/').filter(Boolean);
    if (!owner || !repo) return null;
    return { owner, repo };
  } catch {
    return null;
  }
}

export function sortPullRequests(prs: MergedPullRequest[]): MergedPullRequest[] {
  return [...prs].sort((a, b) => b.mergedAt.localeCompare(a.mergedAt) || a.url.localeCompare(b.url));
}

export function sortFeaturedProjects(projects: FeaturedProject[]): FeaturedProject[] {
  const order = new Map(featuredMatchers.map((matcher, index) => [matcher.id, index]));
  return [...projects].sort((a, b) => {
    const byCount = b.prs.length - a.prs.length;
    if (byCount !== 0) return byCount;
    return (order.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (order.get(b.id) ?? Number.MAX_SAFE_INTEGER);
  });
}

export function totalMergedCount(projects: FeaturedProject[]): number {
  return projects.reduce((total, project) => total + project.prs.length, 0);
}

export function fallbackOpenSourcePayload(updatedAt = new Date().toISOString()): OpenSourcePrsPayload {
  const projects = sortFeaturedProjects(
    fallbackProjects.map((project) => ({ ...project, prs: sortPullRequests(project.prs) })),
  );
  return {
    projects,
    totalMerged: totalMergedCount(projects),
    source: 'fallback',
    updatedAt,
  };
}

function uniquePullRequests(prs: MergedPullRequest[]): MergedPullRequest[] {
  const byUrl = new Map<string, MergedPullRequest>();
  for (const pr of prs) {
    if (!pr?.url || !pr.title || !pr.mergedAt) continue;
    byUrl.set(pr.url, pr);
  }
  return sortPullRequests([...byUrl.values()]);
}

export function groupMergedPullRequests(prs: MergedPullRequest[]): FeaturedProject[] {
  const grouped = featuredMatchers.map((matcher) => ({
    id: matcher.id,
    name: matcher.name,
    prs: [] as MergedPullRequest[],
  }));

  for (const pr of uniquePullRequests(prs)) {
    const parsed = parseGithubRepo(pr.url);
    if (!parsed) continue;
    const index = featuredMatchers.findIndex((matcher) => matcher.matches(parsed.owner, parsed.repo));
    if (index === -1) continue;
    grouped[index].prs.push(pr);
  }

  return grouped;
}

/** Keep verified fallback PRs if GitHub search is incomplete, and never drop a featured project. */
export function mergeWithFallback(liveProjects: FeaturedProject[], fallback = fallbackOpenSourcePayload()): FeaturedProject[] {
  const fallbackById = new Map(fallback.projects.map((project) => [project.id, project]));
  const liveById = new Map(liveProjects.map((project) => [project.id, project]));

  return sortFeaturedProjects(
    featuredMatchers.map((matcher) => {
      const live = liveById.get(matcher.id);
      const baseline = fallbackById.get(matcher.id);
      return {
        id: matcher.id,
        name: matcher.name,
        prs: uniquePullRequests([...(live?.prs ?? []), ...(baseline?.prs ?? [])]),
      };
    }),
  );
}

export function buildOpenSourcePayload(
  liveProjects: FeaturedProject[] | null,
  source: OpenSourcePrsPayload['source'],
  updatedAt = new Date().toISOString(),
): OpenSourcePrsPayload {
  const projects = liveProjects ? mergeWithFallback(liveProjects) : fallbackOpenSourcePayload(updatedAt).projects;
  return {
    projects,
    totalMerged: totalMergedCount(projects),
    source,
    updatedAt,
  };
}

export function isOpenSourcePrsPayload(value: unknown): value is OpenSourcePrsPayload {
  if (!value || typeof value !== 'object') return false;
  const payload = value as Partial<OpenSourcePrsPayload>;
  if (!Array.isArray(payload.projects) || typeof payload.totalMerged !== 'number') return false;
  return payload.projects.every((project) => (
    project
    && typeof project.id === 'string'
    && typeof project.name === 'string'
    && Array.isArray(project.prs)
    && project.prs.every((pr) => pr && typeof pr.title === 'string' && typeof pr.url === 'string' && typeof pr.mergedAt === 'string')
  ));
}
