import { neon } from '@neondatabase/serverless';
import type { VercelRequest, VercelResponse } from '@vercel/node';

/**
 * Visitor stats for the portfolio.
 *
 *   POST /api/visit  { vid }  -> registers the visitor (first time) or refreshes "last seen", returns stats
 *   GET  /api/visit           -> returns stats without registering anyone
 *
 * `vid` is a random UUID the browser generates once and keeps in localStorage. Nothing else is stored:
 * no IP address, no user agent, no personal data. Total = every distinct vid ever seen.
 * Online = vids seen in the last ONLINE_WINDOW seconds (the page pings every ~30s while the tab is visible).
 */

const ONLINE_WINDOW_SECONDS = 70;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ALLOWED_HOSTS = new Set(['anuragdubey.space', 'www.anuragdubey.space', 'localhost', '127.0.0.1']);

const originAllowed = (origin: string | undefined) => {
  if (!origin) return true; // same-origin GETs and non-browser clients send no Origin
  try {
    const { hostname } = new URL(origin);
    return ALLOWED_HOSTS.has(hostname) || hostname.endsWith('.vercel.app');
  } catch {
    return false;
  }
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!originAllowed(req.headers.origin)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return res.status(500).json({ error: 'DATABASE_URL is not configured' });
  }

  try {
    const sql = neon(databaseUrl);

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {};
      const vid = typeof body.vid === 'string' ? body.vid : '';
      if (!UUID_RE.test(vid)) {
        return res.status(400).json({ error: 'Invalid visitor id' });
      }

      const [, counts] = await sql.transaction([
        sql`INSERT INTO visitors (id) VALUES (${vid}) ON CONFLICT (id) DO UPDATE SET last_seen = now()`,
        sql`SELECT
              (SELECT count(*) FROM visitors)::int AS total,
              (SELECT count(*) FROM visitors WHERE last_seen > now() - make_interval(secs => ${ONLINE_WINDOW_SECONDS}))::int AS online`,
      ]);
      return res.status(200).json({ total: counts[0].total, online: counts[0].online });
    }

    const rows = await sql`SELECT
        (SELECT count(*) FROM visitors)::int AS total,
        (SELECT count(*) FROM visitors WHERE last_seen > now() - make_interval(secs => ${ONLINE_WINDOW_SECONDS}))::int AS online`;
    return res.status(200).json({ total: rows[0].total, online: rows[0].online });
  } catch (error) {
    console.error('visit api error', error);
    return res.status(500).json({ error: 'Internal error' });
  }
}
