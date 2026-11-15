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
      className="section-padding relative overflow-hidden !py-3 sm:!py-4 md:!py-5"
    >
      <div ref={ref} className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-kicker">My stuff</div>
          <h2 className="t-heading mt-2" style={displayStyle}>
            Stuff I've shipped
          </h2>

          <ShowMore className="mt-5 sm:mt-6" listClassName="flex flex-col gap-6" restGap="pt-6" noun="projects">
            {topProjects.map((project) => (
              <article key={project.title} className="flex items-start gap-4">
                {/* thumbnail, same size as the logos in work experience and wins */}
                <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border text-foreground sm:h-14 sm:w-14">
                  {project.title === 'TapPay' ? (
                    <TapPayLogo className="h-7 w-7 sm:h-8 sm:w-8" />
                  ) : project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                      draggable={false}
                    />
                  ) : (
                    <Github className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[15px] font-semibold text-foreground sm:text-[16px]">{project.title}</h3>
                    {project.status && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </span>
                        {project.status}
                      </span>
                    )}
                  </div>

                  <p className="mt-0.5 text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
                    {project.description}
                  </p>

                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground/80">
                    {project.tech.join(' · ')}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-4">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-[12px] font-medium text-foreground underline decoration-border underline-offset-[5px] transition-colors hover:decoration-foreground"
                      >
                        Check it out
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Github className="h-3.5 w-3.5" /> Repo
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
