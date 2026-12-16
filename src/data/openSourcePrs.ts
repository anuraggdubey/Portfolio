/**
 * Merged pull requests by @anuraggdubey in repositories he does not own.
 *
 * Snapshot date: 2026-12-16
 * Source query:
 *   author:anuraggdubey is:pr is:merged -user:anuraggdubey
 * GitHub search reported total_count 49 with incomplete_results false.
 * That query drops anuraggdubey/* (his repos and forks). Every repo below
 * was checked and is not a fork.
 *
 * To refresh: rerun the query, regroup repos into the five projects, set each
 * mergedCount to the full project total, and replace `prs` with 3–5 recent
 * merges (title, url, repo, mergedAt). Merges that do not fit a project stay
 * in `otherMergedPullRequests` and still add into `totalMerged`.
 */

export type MergedPullRequest = {
  title: string;
  url: string;
  /** Repository name, without the owner. */
  repo: string;
  /** ISO timestamp from the pull request's merged_at field. */
  mergedAt: string;
};

export type OpenSourceProject = {
  id: string;
  name: string;
  mergedCount: number;
  /** Public GitHub search of his merged PRs for this org or repo. */
  searchUrl: string;
  /** A few recent merges. The row count is `mergedCount`, not `prs.length`. */
  prs: MergedPullRequest[];
};

const pullSearch = (query: string) =>
  `https://github.com/search?q=${encodeURIComponent(query)}&type=pullrequests`;

const AUTHOR = "author:anuraggdubey";

export const openSourceMerged = {
  asOf: "2026-12-16",
  username: "anuraggdubey",
  totalMerged: 49,
  projects: [
    {
      id: "near-builders",
      name: "NEAR Builders",
      mergedCount: 27,
      searchUrl: pullSearch(`is:pr ${AUTHOR} is:merged org:NEARBuilders`),
      prs: [
        {
          title: "fix(api): guard tenant status transitions",
          url: "https://github.com/NEARBuilders/citynode.app/pull/599",
          repo: "citynode.app",
          mergedAt: "2026-11-27T11:55:15Z",
        },
        {
          title: "fix: refuse owning-org and partner-org members as testers whatever their active org is",
          url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/336",
          repo: "feedback.nearbuilders.org",
          mergedAt: "2026-11-24T08:47:38Z",
        },
        {
          title: "Fix personal organization in project picker",
          url: "https://github.com/NEARBuilders/nearbuilders.org/pull/349",
          repo: "nearbuilders.org",
          mergedAt: "2026-11-05T19:34:45Z",
        },
        {
          title: "fix(api): make payment webhooks idempotent",
          url: "https://github.com/NEARBuilders/nearmerch.com/pull/263",
          repo: "nearmerch.com",
          mergedAt: "2026-11-02T20:01:30Z",
        },
        {
          title: "fix(api): bound leaderboard history rebuilds",
          url: "https://github.com/NEARBuilders/activity.nearbuilders.org/pull/96",
          repo: "activity.nearbuilders.org",
          mergedAt: "2026-10-31T15:04:51Z",
        },
      ],
    },
    {
      id: "hydradb",
      name: "HydraDB",
      mergedCount: 1,
      searchUrl: pullSearch(`is:pr ${AUTHOR} is:merged org:hydra-db`),
      prs: [
        {
          title: "Mark unsourced facts in retrieval context",
          url: "https://github.com/hydra-db/selfgraph/pull/1705",
          repo: "selfgraph",
          mergedAt: "2026-12-15T22:06:37Z",
        },
      ],
    },
    {
      id: "assemblyai",
      name: "AssemblyAI",
      mergedCount: 7,
      searchUrl: pullSearch(`is:pr ${AUTHOR} is:merged org:AssemblyAI`),
      prs: [
        {
          title: "Accept an API key with extra whitespace after Bearer (Fixes #170)",
          url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/172",
          repo: "assemblyai-mcp",
          mergedAt: "2026-12-02T07:18:47Z",
        },
        {
          title: "Refuse the upload link in submit_transcript's webhook_url (Fixes #215)",
          url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/218",
          repo: "assemblyai-mcp",
          mergedAt: "2026-12-02T07:14:55Z",
        },
        {
          title: 'Report style "custom" when custom_prompt replaces the summary style (Fixes #217)',
          url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/220",
          repo: "assemblyai-mcp",
          mergedAt: "2026-12-01T23:05:03Z",
        },
        {
          title: "Ignore a leading UTF-8 BOM in the JSON body check (Fixes #188)",
          url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/190",
          repo: "assemblyai-mcp",
          mergedAt: "2026-12-01T23:03:36Z",
        },
      ],
    },
    {
      id: "headlamp",
      name: "Headlamp",
      mergedCount: 5,
      searchUrl: pullSearch(`is:pr ${AUTHOR} is:merged repo:kubernetes-sigs/headlamp`),
      prs: [
        {
          title: "frontend: Terminal: Handle missing Pod containers",
          url: "https://github.com/kubernetes-sigs/headlamp/pull/9057",
          repo: "headlamp",
          mergedAt: "2026-12-05T15:21:28Z",
        },
        {
          title: "frontend: node: Keep node stats on the node that is open",
          url: "https://github.com/kubernetes-sigs/headlamp/pull/8942",
          repo: "headlamp",
          mergedAt: "2026-12-05T15:20:08Z",
        },
        {
          title: "frontend: PodDebugTerminal: Cancel the pod watch after each poll",
          url: "https://github.com/kubernetes-sigs/headlamp/pull/8957",
          repo: "headlamp",
          mergedAt: "2026-12-05T15:17:29Z",
        },
        {
          title: "backend: Remove the static files temp copy on shutdown",
          url: "https://github.com/kubernetes-sigs/headlamp/pull/8914",
          repo: "headlamp",
          mergedAt: "2026-11-30T00:44:21Z",
        },
      ],
    },
    {
      id: "headlamp-plugins",
      name: "Headlamp Plugins",
      mergedCount: 0,
      searchUrl: pullSearch(`is:pr ${AUTHOR} is:merged repo:headlamp-k8s/plugins`),
      prs: [],
    },
  ] satisfies OpenSourceProject[],
};

/** Merged PRs that count toward the total and do not get their own row. */
export const otherMergedPullRequests = [
  { repo: "Nakshatra05/Deja-Vu-Memories", count: 4 },
  { repo: "MultiAgency/extents", count: 3 },
  { repo: "Demiladepy/zeta-labs", count: 2 },
] as const;
