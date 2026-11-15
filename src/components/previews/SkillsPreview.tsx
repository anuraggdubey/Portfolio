import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  siBun,
  siDocker,
  siEthereum,
  siExpress,
  siFigma,
  siFirebase,
  siFramer,
  siGit,
  siGithub,
  siGooglegemini,
  siJavascript,
  siLinux,
  siMongodb,
  siNear,
  siNextdotjs,
  siNodedotjs,
  siOpenai,
  siOpenzeppelin,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siReactquery,
  siRust,
  siShadcnui,
  siSolana,
  siSolidity,
  siStellar,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
  siWagmi,
  siZod,
  siAnthropic,
  type SimpleIcon,
} from 'simple-icons';

type Tech = { name: string; icon?: SimpleIcon };

const t = (name: string, icon?: SimpleIcon): Tech => ({ name, icon });

const categories: { label: string; items: Tech[] }[] = [
  {
    label: 'Frontend',
    items: [
      t('React', siReact),
      t('Next.js', siNextdotjs),
      t('TypeScript', siTypescript),
      t('JavaScript', siJavascript),
      t('Tailwind CSS', siTailwindcss),
      t('Framer Motion', siFramer),
      t('shadcn/ui', siShadcnui),
      t('TanStack Query', siReactquery),
      t('Vite', siVite),
      t('React Native'),
    ],
  },
  {
    label: 'Backend & Data',
    items: [
      t('Node.js', siNodedotjs),
      t('Express', siExpress),
      t('PostgreSQL', siPostgresql),
      t('Supabase', siSupabase),
      t('Drizzle ORM'),
      t('Prisma', siPrisma),
      t('MongoDB', siMongodb),
      t('Firebase', siFirebase),
      t('Zod', siZod),
      t('Better Auth'),
    ],
  },
  {
    label: 'Web3',
    items: [
      t('Solidity', siSolidity),
      t('Hardhat'),
      t('OpenZeppelin', siOpenzeppelin),
      t('Monad'),
      t('Ethereum', siEthereum),
      t('Stellar & Soroban', siStellar),
      t('Solana', siSolana),
      t('NEAR', siNear),
      t('Rust', siRust),
      t('ethers.js'),
      t('viem'),
      t('wagmi', siWagmi),
    ],
  },
  {
    label: 'AI',
    items: [
      t('OpenAI', siOpenai),
      t('Claude API', siAnthropic),
      t('Gemini', siGooglegemini),
      t('Vercel AI SDK'),
      t('AI Agents'),
      t('Python', siPython),
      t('TensorFlow', siTensorflow),
    ],
  },
  {
    label: 'Tools',
    items: [
      t('Git', siGit),
      t('GitHub', siGithub),
      t('Vercel', siVercel),
      t('Docker', siDocker),
      t('Bun', siBun),
      t('Vitest', siVitest),
      t('Playwright'),
      t('Postman', siPostman),
      t('Figma', siFigma),
      t('Linux', siLinux),
    ],
  },
];

/** Brand colours that are near-black vanish on dark backgrounds, so keep those neutral. */
const isDarkHex = (hex: string) => {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.3;
};

const Chip = ({ tech }: { tech: Tech }) => {
  const [hover, setHover] = useState(false);
  const brand = tech.icon && !isDarkHex(tech.icon.hex) ? `#${tech.icon.hex}` : undefined;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group flex items-center gap-1.5 rounded-full border border-border/70 bg-background/60 py-1 pl-2 pr-2.5 text-[11px] font-medium text-foreground/75 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-foreground/25 hover:text-foreground"
    >
      {tech.icon ? (
        <svg
          viewBox="0 0 24 24"
          role="img"
          aria-label={tech.name}
          className="h-3.5 w-3.5 shrink-0 transition-colors duration-300"
          style={{ fill: hover && brand ? brand : 'currentColor', opacity: hover ? 1 : 0.7 }}
        >
          <path d={tech.icon.path} />
        </svg>
      ) : (
        <span
          aria-hidden="true"
          className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] bg-foreground/10 text-[8px] font-bold uppercase"
        >
          {tech.name[0]}
        </span>
      )}
      {tech.name}
    </div>
  );
};

const SkillsPreview = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const displayStyle = { fontFamily: "'Space Grotesk', var(--font-display)" };

  return (
    <section id="skills" className="section-padding relative overflow-hidden !py-3 sm:!py-4 md:!py-5">
      <div ref={ref} className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-kicker">Technologies</div>
          <h2
            className="mt-1.5 text-[14px] font-bold leading-5 tracking-[-0.03em] text-foreground sm:text-[15px]"
            style={displayStyle}
          >
            The toolkit
          </h2>
          <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground sm:text-[11px]">
            What I reach for when building across web, mobile, AI and blockchain.
          </p>
        </motion.div>

        <div className="mt-5 space-y-5 sm:mt-6">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: catIdx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
                  {cat.label}
                </span>
                <div className="h-px flex-1 bg-border/50" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((tech) => (
                  <Chip key={tech.name} tech={tech} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsPreview;
