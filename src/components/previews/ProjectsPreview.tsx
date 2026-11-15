import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, FolderGit2, Github } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ShowMore from '@/components/ShowMore';
import TapPayLogo from '@/components/TapPayLogo';
import merchantMitraPreview from '../../../ss/merchantmitra.png';
import workinggentPreview from '../../../ss/workinggent.png';
import assetRegistryPreview from '../../../ss/assetregistry.png';
import novaDexPreview from '../../../ss/novadex.png';
import covenantPreview from '../../../ss/covenant.png';

type ProjectPreviewItem = {
  title: string;
  status?: string;
  description: string;
  tech: string[];
  image?: string;
  github: string;
  live?: string;
};

const topProjects: ProjectPreviewItem[] = [
  {
    title: 'TapPay',
    status: 'still cooking',
    description:
      'Contactless crypto payments. Tap two phones over NFC or send to an @username and it settles on-chain in about a second. No seed phrases, and your keys never leave your phone. Live on Monad mainnet, and I am still building it.',
    tech: ['React Native', 'TypeScript', 'Solidity', 'NFC', 'Stablecoins'],
    image: 'https://raw.githubusercontent.com/anuraggdubey/Tap-Pay/main/docs/screenshots/social/Home.jpg',
    github: 'https://github.com/anuraggdubey/Tap-Pay',
    live: 'https://tapxpay.vercel.app/',
  },
  {
    title: 'Verity',
    description:
      'A merge gate for AI finance agents. Isolated cases, deterministic controls and structured repair before anything touches the ledger. Won a track at Syndicate by Maximor.',
    tech: ['Next.js', 'TypeScript', 'AI Agents', 'FinTech'],
    image: 'https://raw.githubusercontent.com/anuraggdubey/verity/main/docs/screenshots/queue.png',
    github: 'https://github.com/anuraggdubey/verity',
    live: 'https://verity-merge-control.vercel.app',
  },
  {
    title: 'NovaDEX',
    description:
      "Finds the best swap route across Stellar's liquidity (SDEX and Aquarius pools) and runs it as one atomic transaction, with on-chain proof of what you saved.",
    tech: ['Stellar', 'Soroban', 'React', 'TypeScript'],
    image: novaDexPreview,
    github: 'https://github.com/anuraggdubey/NovaDex',
    live: 'https://novaxdex.vercel.app/',
  },
  {
    title: 'Covenant',
    description:
      'An autonomous options agent trading short-dated SPY and QQQ vertical spreads, sized so the max loss is known to the dollar before every order.',
    tech: ['Next.js', 'TypeScript', 'AI Agents', 'Alpaca API'],
    image: covenantPreview,
    github: 'https://github.com/anuraggdubey/Covenant',
    live: 'https://alpaca-covenant.vercel.app/',
  },
  {
    title: 'UrPilot',
    description:
      'A hands-free, voice-controlled browser assistant for Chrome and Edge. Say what you want and it navigates, summarizes and reads it back to you.',
    tech: ['TypeScript', 'Speech API', 'TTS', 'Browser Extension'],
    github: 'https://github.com/anuraggdubey/UrPilot',
    live: 'https://microsoftedge.microsoft.com/addons/detail/urpilot/dckoojfpocofcagpgeppkkmgbkjielaa',
  },
  {
    title: 'WorkingGent',
    description:
      'A multi-agent platform that takes the busywork off your plate: a GitHub agent, a coding agent and a document agent in one workspace.',
    tech: ['TypeScript', 'AI Agents', 'OpenAI'],
    image: workinggentPreview,
    github: 'https://github.com/anuraggdubey/WorkingGent',
    live: 'https://workinggent.vercel.app/',
  },
  {
    title: 'Merchant Mitra',
    description:
      'A dashboard for local merchants to track UPI payments, daily activity and simple financial insights.',
    tech: ['React', 'Node.js', 'Firebase'],
    image: merchantMitraPreview,
    github: 'https://github.com/anuraggdubey/Merchant-Mitra',
    live: 'https://merchant-mitra.vercel.app/',
  },
  {
    title: 'Stellar Asset Registry',
    description:
      'Ownership records on Stellar: issue, transfer and verify assets on-chain.',
    tech: ['Stellar', 'JavaScript', 'Node.js'],
    image: assetRegistryPreview,
    github: 'https://github.com/anuraggdubey/asset-registry',
    live: 'https://register-asset.vercel.app/',
  },
];

const ProjectsPreview = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const navigate = useNavigate();
  const displayStyle = {
    fontFamily: "'Bricolage Grotesque', var(--font-display)",
  };

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden !py-6 sm:!py-7 md:!py-8"
    >
      <div ref={ref} className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <ShowMore
            initial={2}
            noun="projects"
            listClassName="grid gap-4 sm:grid-cols-2"
            restGap="pt-4"
            heading={
              <>
                <div className="section-kicker">My stuff</div>
                <h2 className="t-heading mt-2" style={displayStyle}>
                  Stuff I've shipped
                </h2>
              </>
            }
          >
            {topProjects.map((project) => (
              <article
                key={project.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/60 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_16px_40px_-16px_hsl(var(--brand)/0.45)]"
              >
                {/* preview */}
                <a
                  href={project.live || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-secondary/50"
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      loading="lazy"
                      draggable={false}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand/15 via-transparent to-brand/5 text-foreground">
                      {project.title === 'TapPay' ? <TapPayLogo className="h-12 w-12" /> : <Github className="h-8 w-8 text-muted-foreground/60" />}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                  {project.status && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2 py-0.5 text-[10px] font-medium text-foreground/80 backdrop-blur">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      {project.status}
                    </span>
                  )}
                  <span className="absolute right-3 top-3 flex h-7 w-7 translate-y-1 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>

                {/* body */}
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <h3 className="text-[15px] font-semibold text-foreground" style={displayStyle}>
                    {project.title}
                  </h3>
                  <p className="line-clamp-3 text-[12px] leading-relaxed text-muted-foreground">{project.description}</p>
                  <p className="mt-auto pt-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground/80">
                    {project.tech.join(' · ')}
                  </p>
                  <div className="flex items-center gap-4 border-t border-border/60 pt-2.5">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                      >
                        Check it out
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Github className="h-3 w-3" /> Repo
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </ShowMore>

          <button
            onClick={() => navigate('/projects')}
            className="group mt-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-[11px] font-medium text-foreground/80 transition-all duration-300 hover:border-brand/50 hover:text-foreground sm:text-[12px]"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            See all projects
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
