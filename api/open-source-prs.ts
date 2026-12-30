import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  MERGED_PR_SEARCH_QUERY,
  buildOpenSourcePayload,
  fallbackOpenSourcePayload,
  groupMergedPullRequests,
  type MergedPullRequest,
  type OpenSourcePrsPayload,
} from './_lib/featuredOpenSource.js';

/**
 * Live merged-PR feed for the featured open-source projects.
 *
 * One paginated GitHub search (`author:anuraggdubey is:pr is:merged`) is grouped into the
 * featured orgs/repos. Live responses stay on the CDN for a few minutes so a newly merged
 * PR shows up quickly, including on the first visit after an idle period. GitHub calls
 * fail before the function timeout. `GITHUB_TOKEN` is optional and only raises the rate limit.
 */

const GITHUB_SEARCH_URL = 'https://api.github.com/search/issues';
const GITHUB_TIMEOUT_MS = 8_000;
const LIVE_CACHE_SECONDS = 300;
const FALLBACK_CACHE_SECONDS = 60;
const MEMORY_TTL_MS = LIVE_CACHE_SECONDS * 1000;
const MAX_PAGES = 10;
const ALLOWED_HOSTS = new Set(['anuragdubey.space', 'www.anuragdubey.space', 'localhost', '127.0.0.1']);

type CacheEntry = { expiresAt: number; payload: OpenSourcePrsPayload };

let memoryCache: CacheEntry | null = null;
let lastGoodPayload: OpenSourcePrsPayload | null = null;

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

    const response = await fetch(url, {
      headers: githubHeaders(),
      signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
    });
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

function cacheHeaders(kind: 'live' | 'fallback') {
  if (kind === 'live') {
    // Keep the CDN window short and skip stale-while-revalidate so the first visitor
    // after a quiet period waits for a fresh GitHub payload instead of yesterday's counts.
    const cdn = `public, s-maxage=${LIVE_CACHE_SECONDS}, stale-if-error=${FALLBACK_CACHE_SECONDS}`;
    return {
      cacheControl: `public, max-age=0, s-maxage=${LIVE_CACHE_SECONDS}`,
      cdnCacheControl: cdn,
    };
  }

  const cdn = `public, s-maxage=${FALLBACK_CACHE_SECONDS}, stale-while-revalidate=${FALLBACK_CACHE_SECONDS}`;
  return {
    cacheControl: `public, max-age=0, s-maxage=${FALLBACK_CACHE_SECONDS}, stale-while-revalidate=${FALLBACK_CACHE_SECONDS}`,
    cdnCacheControl: cdn,
  };
}

async function loadPayload(): Promise<{ payload: OpenSourcePrsPayload; cache: 'live' | 'fallback' }> {
  if (memoryCache && memoryCache.expiresAt > Date.now()) {
    return {
      payload: memoryCache.payload,
      cache: memoryCache.payload.source === 'github' ? 'live' : 'fallback',
    };
  }

  try {
    const live = groupMergedPullRequests(await fetchMergedPullRequests());
    const payload = buildOpenSourcePayload(live, 'github');
    lastGoodPayload = payload;
    memoryCache = { expiresAt: Date.now() + MEMORY_TTL_MS, payload };
    return { payload, cache: 'live' };
  } catch (error) {
    console.error('open-source-prs api error', error);
    if (lastGoodPayload) {
      // Reused payloads are not fresh GitHub data; keep them off the long live CDN window.
      memoryCache = { expiresAt: Date.now() + FALLBACK_CACHE_SECONDS * 1000, payload: lastGoodPayload };
      return { payload: lastGoodPayload, cache: 'fallback' };
    }
    const payload = fallbackOpenSourcePayload();
    memoryCache = { expiresAt: Date.now() + FALLBACK_CACHE_SECONDS * 1000, payload };
    return { payload, cache: 'fallback' };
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

  const { payload, cache } = await loadPayload();
  const headers = cacheHeaders(cache);
  res.setHeader('Cache-Control', headers.cacheControl);
  res.setHeader('CDN-Cache-Control', headers.cdnCacheControl);
  res.setHeader('Vercel-CDN-Cache-Control', headers.cdnCacheControl);
  return res.status(200).json(payload);
}
