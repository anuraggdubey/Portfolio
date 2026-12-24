import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  MERGED_PR_SEARCH_QUERY,
  buildOpenSourcePayload,
  fallbackOpenSourcePayload,
  groupMergedPullRequests,
  type MergedPullRequest,
  type OpenSourcePrsPayload,
} from '../src/lib/featuredOpenSource';

/**
 * Live merged-PR feed for the featured open-source projects.
 *
 * One paginated GitHub search (`author:anuraggdubey is:pr is:merged`) is grouped into the
 * featured orgs/repos. Results are cached in memory and on the CDN so page views do not
 * each hit GitHub. `GITHUB_TOKEN` is optional and only raises the rate limit.
 */

const GITHUB_SEARCH_URL = 'https://api.github.com/search/issues';
const CACHE_TTL_MS = 30 * 60 * 1000;
const ERROR_CACHE_TTL_MS = 60 * 1000;
const MAX_PAGES = 10;
const ALLOWED_HOSTS = new Set(['anuragdubey.space', 'www.anuragdubey.space', 'localhost', '127.0.0.1']);

type CacheEntry = { expiresAt: number; payload: OpenSourcePrsPayload };

let memoryCache: CacheEntry | null = null;

const originAllowed = (origin: string | undefined) => {
  if (!origin) return true;
  try {
    const { hostname } = new URL(origin);
    return ALLOWED_HOSTS.has(hostname) || hostname.endsWith('.vercel.app');
  } catch {
    return false;
  }
};

const githubHeaders = () => {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'anuraggdubey-portfolio',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
};

type GithubSearchItem = {
  title?: string;
  html_url?: string;
  closed_at?: string | null;
  pull_request?: { merged_at?: string | null };
};

const toMergedPullRequest = (item: GithubSearchItem): MergedPullRequest | null => {
  const mergedAt = item.pull_request?.merged_at || item.closed_at;
  if (!item.html_url || !item.title || !mergedAt) return null;
  return { title: item.title, url: item.html_url, mergedAt };
};

async function fetchMergedPullRequests(): Promise<MergedPullRequest[]> {
  const collected: MergedPullRequest[] = [];

  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const url = new URL(GITHUB_SEARCH_URL);
    url.searchParams.set('q', MERGED_PR_SEARCH_QUERY);
    url.searchParams.set('per_page', '100');
    url.searchParams.set('page', String(page));
    url.searchParams.set('sort', 'updated');
    url.searchParams.set('order', 'desc');

    const response = await fetch(url, { headers: githubHeaders() });
    if (!response.ok) {
      throw new Error(`GitHub search failed with ${response.status}`);
    }

    const data = (await response.json()) as {
      total_count?: number;
      incomplete_results?: boolean;
      items?: GithubSearchItem[];
    };
    const items = Array.isArray(data.items) ? data.items : [];
    for (const item of items) {
      const pr = toMergedPullRequest(item);
      if (pr) collected.push(pr);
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

async function loadPayload(): Promise<{ payload: OpenSourcePrsPayload; ttlMs: number }> {
  if (memoryCache && memoryCache.expiresAt > Date.now()) {
    return { payload: memoryCache.payload, ttlMs: Math.max(0, memoryCache.expiresAt - Date.now()) };
  }

  try {
    const live = groupMergedPullRequests(await fetchMergedPullRequests());
    const payload = buildOpenSourcePayload(live, 'github');
    memoryCache = { expiresAt: Date.now() + CACHE_TTL_MS, payload };
    return { payload, ttlMs: CACHE_TTL_MS };
  } catch (error) {
    console.error('open-source-prs api error', error);
    const payload = fallbackOpenSourcePayload();
    memoryCache = { expiresAt: Date.now() + ERROR_CACHE_TTL_MS, payload };
    return { payload, ttlMs: ERROR_CACHE_TTL_MS };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!originAllowed(req.headers.origin)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const { payload, ttlMs } = await loadPayload();
  const maxAge = Math.max(30, Math.floor(ttlMs / 1000));
  res.setHeader('Cache-Control', `public, s-maxage=${maxAge}, stale-while-revalidate=3600`);
  return res.status(200).json(payload);
}
