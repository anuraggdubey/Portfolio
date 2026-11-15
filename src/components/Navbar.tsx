import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Camera, FolderGit2, Home, Send, UserRound, type LucideIcon } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

type DockLink = { label: string; href: string; icon: LucideIcon };

// Labels only show on hover/focus, so the dock stays icons-only.
const links: DockLink[] = [
  { label: 'Home base', href: '/', icon: Home },
  { label: 'The lore', href: '/about', icon: UserRound },
  { label: 'My stuff', href: '/projects', icon: FolderGit2 },
  { label: 'Clicks', href: '/clicks', icon: Camera },
  { label: 'Hit me up', href: '/contact', icon: Send },
];

const Tip = ({ label }: { label: string }) => (
  <span
    role="tooltip"
    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 text-[11px] font-medium text-background opacity-0 shadow-lg transition-all duration-200 ease-out group-hover/dock:translate-y-0 group-hover/dock:opacity-100 group-focus-visible/dock:translate-y-0 group-focus-visible/dock:opacity-100"
  >
    {label}
    <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-foreground" />
  </span>
);

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <motion.nav
      aria-label="Main"
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed inset-x-0 bottom-4 z-[900] flex justify-center px-4 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="flex items-center gap-0.5 rounded-full border border-border bg-background/70 p-1.5 shadow-[0_18px_60px_hsl(var(--foreground)/0.12)] backdrop-blur-xl">
        {links.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              to={href}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              className="group/dock relative flex h-10 w-10 items-center justify-center rounded-full outline-none"
            >
              {active && (
                <motion.span
                  layoutId="dock-active"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-secondary"
                />
              )}
              <motion.span
                whileHover={{ scale: 1.18, y: -2 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                className={`relative transition-colors duration-200 ${
                  active ? 'text-foreground' : 'text-muted-foreground group-hover/dock:text-foreground'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
              </motion.span>
              {active && <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-brand" />}
              <Tip label={label} />
            </Link>
          );
        })}

        <div className="mx-1 h-5 w-px bg-border" />

        <div className="group/dock relative flex h-10 w-10 items-center justify-center">
          <ThemeToggle />
          <Tip label="Vibe check" />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
