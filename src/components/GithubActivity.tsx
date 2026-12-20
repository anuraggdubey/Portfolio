import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import OpenSourcePrs from '@/components/OpenSourcePrs';

const USERNAME = 'anuraggdubey';
const CONTRIB_URL = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;
const CACHE_MINUTES = 10;

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

/** tiny sessionStorage cache so refreshing the page doesn't hammer the contributions API */
const cached = async <T,>(key: string, load: () => Promise<T>): Promise<T> => {
  try {
    const raw = sessionStorage.getItem(key);
    if (raw) {
      const { at, data } = JSON.parse(raw);
      if (Date.now() - at < CACHE_MINUTES * 60_000) return data as T;
    }
  } catch {
    /* ignore */
  }
  const data = await load();
  try {
    sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* ignore */
  }
  return data;
};

// brand-coloured scale instead of GitHub green
const levelStyle = (level: number): React.CSSProperties => {
  if (level === 0) return { background: 'hsl(var(--foreground) / 0.07)' };
  const alpha = [0, 0.28, 0.5, 0.75, 1][level];
  return {
    background: `hsl(var(--brand) / ${alpha})`,
    boxShadow: level === 4 ? '0 0 10px hsl(var(--brand) / 0.55)' : undefined,
  };
};

const GithubActivity = () => {
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    cached<Day[]>('gh-contrib-v2', async () => {
      const res = await fetch(CONTRIB_URL);
      if (!res.ok) throw new Error('contrib');
      const json = await res.json();
      if (!Array.isArray(json.contributions)) throw new Error('contrib shape');
      return json.contributions as Day[];
    })
      .then((d) => !cancelled && Array.isArray(d) && setDays(d))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const graph = useMemo(() => {
    if (!days) return null;

    // Start at the first month with real activity (3+ active days), so there is no empty run up front.
    const perMonth = new Map<string, number>();
    days.forEach((d) => d.count > 0 && perMonth.set(d.date.slice(0, 7), (perMonth.get(d.date.slice(0, 7)) ?? 0) + 1));
    const startMonth = [...new Set(days.map((d) => d.date.slice(0, 7)))].find((m) => (perMonth.get(m) ?? 0) >= 3);
    if (!startMonth) return null;
    const monthStart = startMonth + "-01";
    const startDate = new Date(monthStart + "T00:00:00");
    const shown = days.filter((d) => d.date >= monthStart);

    const first = new Date(shown[0].date + 'T00:00:00');
    const offset = first.getDay(); // Sunday = 0, so rows line up with weekdays
    const cells = shown.map((d, i) => ({ ...d, row: (i + offset) % 7, col: Math.floor((i + offset) / 7) }));
    const weeks = Math.floor((shown.length - 1 + offset) / 7) + 1;

    const months: { label: string; col: number }[] = [];
    let lastMonth = -1;
    cells.forEach((c) => {
      const date = new Date(c.date + 'T00:00:00');
      const m = date.getMonth();
      if (m !== lastMonth && (c.row === 0 || months.length === 0)) {
        months.push({ label: date.toLocaleString('en', { month: 'short' }), col: c.col });
        lastMonth = m;
      }
    });

    let total = 0;
    let best = 0;
    let run = 0;
    let longest = 0;
    let active = 0;
    shown.forEach((d) => {
      total += d.count;
      if (d.count > 0) {
        active += 1;
        run += 1;
        longest = Math.max(longest, run);
      } else run = 0;
      best = Math.max(best, d.count);
    });

    return { cells, weeks, months, total, best, longest, active, since: startDate.getFullYear() };
  }, [days]);

  return (
    <section id="github" className="section-padding relative !py-6 sm:!py-7 md:!py-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        {failed && !days ? (
          <OpenSourcePrs className="" />
        ) : (
          <>
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="section-kicker">Receipts</div>
                <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight">GitHub activity</h2>
              </div>
              <a
                href={`https://github.com/${USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                @{USERNAME}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <p className="t-sub mt-1">
              {graph ? (
                <>
                  <span className="font-normal text-foreground">{graph.total.toLocaleString()}</span> contributions in the past year.
                </>
              ) : (
                'Pulling the receipts...'
              )}
            </p>

            {/* contribution graph */}
            <div className="mt-5 overflow-x-auto pb-2 hide-scrollbar">
              {graph ? (
                <div className="min-w-[520px]">
                  <div className="relative mb-1.5 h-3">
                    {graph.months.map((m) => (
                      <span
                        key={`${m.label}-${m.col}`}
                        className="absolute font-mono text-[9px] uppercase tracking-wider text-muted-foreground/70"
                        style={{ left: `${(m.col / graph.weeks) * 100}%` }}
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>
                  <div
                    className="grid gap-[3px]"
                    style={{
                      gridTemplateColumns: `repeat(${graph.weeks}, minmax(0, 1fr))`,
                      gridTemplateRows: 'repeat(7, auto)',
                    }}
                  >
                    {graph.cells.map((c) => (
                      <div
                        key={c.date}
                        title={`${c.count} contribution${c.count === 1 ? '' : 's'} on ${new Date(c.date + 'T00:00:00').toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}`}
                        className="aspect-square rounded-[3px] transition-transform duration-150 hover:scale-150"
                        style={{ gridColumn: c.col + 1, gridRow: c.row + 1, ...levelStyle(c.level) }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-24 animate-pulse rounded-xl bg-foreground/[0.05]" />
              )}
            </div>

            {graph && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span>
                    <span className="text-foreground">{graph.active}</span> active days
                  </span>
                  <span>
                    <span className="text-foreground">{graph.longest}</span> day streak
                  </span>
                  <span>
                    <span className="text-foreground">{graph.best}</span> best day
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  less
                  {[0, 1, 2, 3, 4].map((l) => (
                    <span key={l} className="h-2.5 w-2.5 rounded-[3px]" style={levelStyle(l)} />
                  ))}
                  more
                </div>
              </div>
            )}
            <OpenSourcePrs />
          </>
        )}
      </motion.div>
    </section>
  );
};

export default GithubActivity;
