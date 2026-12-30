#!/usr/bin/env node
/**
 * Refresh api/_lib/openSourcePrsData.ts from GitHub merged PRs.
 *
 * Used by .github/workflows/sync-open-source-prs.yml with the built-in GITHUB_TOKEN.
 * Also safe to run locally: GITHUB_TOKEN=... node scripts/sync-open-source-prs.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const USERNAME = 'anuraggdubey';
const SEARCH_QUERY = `author:${USERNAME} is:pr is:merged -user:${USERNAME}`;
const DATA_PATH = resolve(dirname(fileURLToPath(import.meta.url)), '../api/_lib/openSourcePrsData.ts');
const MAX_PAGES = 10;
const TIMEOUT_MS = 15_000;

const featuredProjects = [
  { id: 'jitsi', name: 'Jitsi Meet', matches: (owner) => owner === 'jitsi' },
  { id: 'hydra-db', name: 'HydraDB', matches: (owner) => owner === 'hydra-db' },
  {
    id: 'kubernetes-sigs',
    name: 'Headlamp / Kubernetes',
    matches: (owner) => owner === 'kubernetes-sigs' || owner === 'kubernetes',
  },
  { id: 'assemblyai', name: 'AssemblyAI', matches: (owner) => owner === 'assemblyai' },
  { id: 'nearbuilders', name: 'NEAR Builders', matches: (owner) => owner === 'nearbuilders' },
  {
    id: 'uber-causalml',
    name: 'Uber CausalML',
    matches: (owner, repo) => owner === 'uber' && repo === 'causalml',
  },
];

const githubHeaders = () => {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'anuraggdubey-portfolio-sync',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
};

const parseRepo = (url) => {
  const [owner, repo] = new URL(url).pathname.split('/').filter(Boolean);
  return { owner: owner?.toLowerCase() ?? '', repo: repo?.toLowerCase() ?? '' };
};

async function fetchMergedPullRequests() {
  const collected = [];

  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const url = new URL('https://api.github.com/search/issues');
    url.searchParams.set('q', SEARCH_QUERY);
    url.searchParams.set('per_page', '100');
    url.searchParams.set('page', String(page));
    url.searchParams.set('sort', 'updated');
    url.searchParams.set('order', 'desc');

    const response = await fetch(url, {
      headers: githubHeaders(),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new Error(`GitHub search failed with ${response.status}`);
    }

    const data = await response.json();
    const items = Array.isArray(data.items) ? data.items : [];
    for (const item of items) {
      const mergedAt = item.pull_request?.merged_at || item.closed_at;
      if (!item.html_url || !item.title || !mergedAt) continue;
      collected.push({ title: item.title, url: item.html_url, mergedAt });
    }

    const total = typeof data.total_count === 'number' ? data.total_count : collected.length;
    if (items.length < 100 || page * 100 >= total) {
      if (data.incomplete_results) {
        throw new Error('GitHub search returned incomplete results');
      }
      break;
    }
  }

  return collected;
}

function groupFeatured(prs) {
  const grouped = featuredProjects.map((project) => ({ ...project, prs: [] }));
  const seen = new Set();

  for (const pr of prs) {
    if (seen.has(pr.url)) continue;
    seen.add(pr.url);
    const { owner, repo } = parseRepo(pr.url);
    const project = grouped.find((entry) => entry.matches(owner, repo));
    if (project) project.prs.push(pr);
  }

  for (const project of grouped) {
    project.prs.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt) || a.url.localeCompare(b.url));
  }

  return grouped;
}

const escape = (value) => JSON.stringify(value);

function renderDataFile(projects) {
  const blocks = projects.map((project) => {
    const prs = project.prs.map((pr) => `      {
        title: ${escape(pr.title)},
        url: ${escape(pr.url)},
        mergedAt: ${escape(pr.mergedAt)},
      }`).join(',\n');
    return `  {
    id: ${escape(project.id)},
    name: ${escape(project.name)},
    prs: [
${prs}
    ],
  }`;
  });

  return `// Public GitHub search: ${SEARCH_QUERY}
export type MergedPullRequest = {
  title: string;
  url: string;
  mergedAt: string;
};

export type FeaturedProject = {
  id: string;
  name: string;
  prs: MergedPullRequest[];
};

export const featuredProjects: FeaturedProject[] = [
${blocks.join(',\n')},
];

export const projects = [...featuredProjects].sort((a, b) => b.prs.length - a.prs.length);

export const totalMerged = projects.reduce((total, project) => total + project.prs.length, 0);
`;
}

const parseExistingProjects = (source) => {
  const projects = [];
  for (const block of source.split(/\n  \{\n    id: /).slice(1)) {
    const id = block.match(/^"([^"]+)"/)?.[1];
    const name = block.match(/name: "([^"]+)"/)?.[1];
    if (!id || !name) continue;
    const prs = [];
    const prRe = /title: ("(?:\\.|[^"\\])*"),\s*url: ("(?:\\.|[^"\\])*"),\s*mergedAt: ("(?:\\.|[^"\\])*")/g;
    let match = prRe.exec(block);
    while (match) {
      prs.push({
        title: JSON.parse(match[1]),
        url: JSON.parse(match[2]),
        mergedAt: JSON.parse(match[3]),
      });
      match = prRe.exec(block);
    }
    projects.push({ id, name, prs });
  }
  return projects;
};

const mergeBaseline = (liveProjects, previousProjects) => {
  const previousById = new Map(previousProjects.map((project) => [project.id, project]));
  return liveProjects.map((project) => {
    const previous = previousById.get(project.id);
    const byUrl = new Map();
    for (const pr of [...(previous?.prs ?? []), ...project.prs]) {
      if (!pr?.url || !pr.title || !pr.mergedAt) continue;
      byUrl.set(pr.url, pr);
    }
    const prs = [...byUrl.values()].sort((a, b) => b.mergedAt.localeCompare(a.mergedAt) || a.url.localeCompare(b.url));
    if (previous && prs.length < previous.prs.length) {
      throw new Error(`Refusing to drop ${project.name} from ${previous.prs.length} to ${prs.length} merged PRs`);
    }
    return { ...project, prs };
  });
};

const previous = readFileSync(DATA_PATH, 'utf8');
const live = mergeBaseline(groupFeatured(await fetchMergedPullRequests()), parseExistingProjects(previous));
for (const project of live) {
  if (project.prs.length === 0) {
    throw new Error(`Refusing to write an empty baseline for ${project.name}`);
  }
}

const next = renderDataFile(live);
if (previous === next) {
  console.log('Open-source PR baseline already up to date.');
  process.exit(0);
}

writeFileSync(DATA_PATH, next);
for (const project of live) {
  console.log(`${project.name}: ${project.prs.length}`);
}
console.log(`Wrote ${live.reduce((total, project) => total + project.prs.length, 0)} featured merged PRs.`);
