import { useEffect, useState } from 'react';
import CountUp from 'react-countup';
import { AnimatePresence, motion } from 'framer-motion';

type Stats = { total: number; online: number };

const API = '/api/visit';
const HEARTBEAT_MS = 30_000;
const STORAGE_KEY = 'visitor-id';

/** Random id created once per browser. It is the only thing stored; it is how "unique visitor" is counted. */
const getVisitorId = () => {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) return existing;
    const id = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, id);
    return id;
  } catch {
    return crypto.randomUUID(); // storage blocked: still counts, but this tab is treated as a new visitor
  }
};

const VisitorCounter = () => {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Local dev only reads the numbers, so working on the site never inflates the real count.
    const register = !import.meta.env.DEV;
    const vid = register ? getVisitorId() : '';

    const sync = async () => {
      try {
        const res = await fetch(API, {
          method: register ? 'POST' : 'GET',
          headers: register ? { 'Content-Type': 'application/json' } : undefined,
          body: register ? JSON.stringify({ vid }) : undefined,
        });
        if (!res.ok) return;
        const data = (await res.json()) as Partial<Stats>;
        if (!cancelled && typeof data.total === 'number' && typeof data.online === 'number') {
          setStats({ total: data.total, online: data.online });
        }
      } catch {
        /* nice-to-have: stay hidden if the API is unreachable */
      }
    };

    sync();
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') sync();
    }, HEARTBEAT_MS);
    const onVisible = () => {
      if (document.visibilityState === 'visible') sync();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  return (
    <AnimatePresence>
      {stats && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed bottom-[4.75rem] right-3 z-[800] md:bottom-5 md:right-5"
          aria-live="polite"
        >
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-border bg-background/80 px-3 py-1.5 text-[11px] font-medium text-muted-foreground shadow-[0_8px_30px_hsl(var(--foreground)/0.08)] backdrop-blur-xl">
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="tabular-nums text-foreground">{stats.online}</span>
              <span>online</span>
            </span>
            <span className="h-3 w-px bg-border" aria-hidden="true" />
            <span className="flex items-center gap-1">
              <span className="tabular-nums text-foreground">
                <CountUp end={stats.total} duration={1.4} separator="," preserveValue />
              </span>
              <span>{stats.total === 1 ? 'visitor' : 'visitors'}</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VisitorCounter;
