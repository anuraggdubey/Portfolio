import { Children, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

type ShowMoreProps = {
  /** section title block; the dropdown toggle sits on the same row, right-aligned */
  heading: ReactNode;
  children: ReactNode;
  /** how many items are visible before the dropdown */
  initial?: number;
  /** what the hidden items are called, e.g. "roles" -> "+3 roles" */
  noun?: string;
  /** outer wrapper classes (margins) */
  className?: string;
  /** layout classes for the list itself (flex / grid / gap) */
  listClassName?: string;
  /** top padding for the revealed group so spacing matches the list gap */
  restGap?: string;
};

const ShowMore = ({
  heading,
  children,
  initial = 1,
  noun = 'more',
  className = '',
  listClassName = '',
  restGap = 'pt-5',
}: ShowMoreProps) => {
  const items = Children.toArray(children);
  const [open, setOpen] = useState(false);
  const head = items.slice(0, initial);
  const rest = items.slice(initial);

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">{heading}</div>
        {rest.length > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground transition-all duration-300 hover:border-brand/50 hover:text-foreground"
          >
            {open ? 'less' : `+${rest.length} ${noun}`}
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-500 ease-out ${open ? 'rotate-180' : 'group-hover:translate-y-0.5'}`}
            />
          </button>
        )}
      </div>

      <div className="mt-4">
        <div className={listClassName}>{head}</div>

        <AnimatePresence initial={false}>
          {open && rest.length > 0 && (
            <motion.div
              key="rest"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className={`${listClassName} ${restGap}`}>{rest}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ShowMore;
