import { useRef } from 'react';
import { ArrowRight, FolderGit2, Github, ExternalLink } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import merchantMitraPreview from '../../../ss/merchantmitra.png';
import workinggentPreview from '../../../ss/workinggent.png';
import assetRegistryPreview from '../../../ss/assetregistry.png';
import novaDexPreview from '../../../ss/novadex.png';
import covenantPreview from '../../../ss/covenant.png';

type ProjectPreviewItem = {
  title: string;
  description: string;
  tech: string[];
  image?: string;
  github: string;
  live?: string;
};

const topProjects: ProjectPreviewItem[] = [
  {
    title: 'TapPay',
    description:
      'Multi-chain phone-to-phone contactless payments. Tap over NFC or send to an @username, with no seed phrases and keys kept on-device. Contracts live on mainnet; still actively building.',
    tech: ['React Native', 'TypeScript', 'Solidity', 'NFC', 'Stablecoins'],
    image: 'https://raw.githubusercontent.com/anuraggdubey/Tap-Pay/main/docs/screenshots/social/Home.jpg',
    github: 'https://github.com/anuraggdubey/Tap-Pay',
    live: 'https://tapxpay.vercel.app/',
  },
  {
    title: 'Verity',
    description:
      'A merge gate for agent-generated finance work. Built to solve the control environment problem in autonomous finance agents with isolated cases, deterministic controls, and structured repair. Winner of global hackathon Syndicate by Maximor.',
    tech: ['Next.js', 'TypeScript', 'AI Agents', 'FinTech', 'Automation'],
    image: 'https://raw.githubusercontent.com/anuraggdubey/verity/main/docs/screenshots/queue.png',
    github: 'https://github.com/anuraggdubey/verity',
    live: 'https://verity-merge-control.vercel.app',
  },
  {
    title: 'NovaDEX',
    description:
      "NovaDEX finds the optimal swap route across Stellar's liquidity sources (SDEX, Aquarius AMM pools) and executes it through a single atomic transaction — Soroban router attestation, path-payment liquidity, and on-chain savings proof.",
    tech: ['Stellar', 'Soroban', 'React', 'TypeScript', 'DEX', 'AMM'],
    image: novaDexPreview,
    github: 'https://github.com/anuraggdubey/NovaDex',
    live: 'https://novaxdex.vercel.app/',
  },
  {
    title: 'Covenant',
    description:
      'Defined-risk vertical spreads on SPY and QQQ. Autonomous options trading agent that buys and sells short-dated vertical spreads with mathematically known maximum loss.',
    tech: ['Next.js', 'TypeScript', 'AI Agents', 'Alpaca API', 'FinTech'],
    image: covenantPreview,
    github: 'https://github.com/anuraggdubey/Covenant',
    live: 'https://alpaca-covenant.vercel.app/',
  },
  {
    title: 'UrPilot',
    description:
      'The ultimate hands-free, voice-controlled browser assistant on Chrome & Edge. Speak natural commands, auto-navigate, summarize pages, and listen to results.',
    tech: ['TypeScript', 'Speech API', 'TTS', 'Browser Extension', 'AI'],
    github: 'https://github.com/anuraggdubey/UrPilot',
    live: 'https://microsoftedge.microsoft.com/addons/detail/urpilot/dckoojfpocofcagpgeppkkmgbkjielaa',
  },
  {
    title: 'WorkingGent',
    description:
      'AI-powered multi-agent platform for automating development, research, and workflow tasks.',
    tech: ['TypeScript', 'AI Agents', 'OpenAI'],
    image: workinggentPreview,
    github: 'https://github.com/anuraggdubey/WorkingGent',
    live: 'https://workinggent.vercel.app/',
  },
  {
    title: 'Merchant Mitra',
    description:
      'Smart merchant dashboard for tracking UPI payments, daily activity, and financial insights.',
    tech: ['React', 'Node.js', 'Firebase'],
    image: merchantMitraPreview,
    github: 'https://github.com/anuraggdubey/Merchant-Mitra',
    live: 'https://merchant-mitra.vercel.app/',
  },
  {
    title: 'Stellar Asset Registry',
    description:
      'A Stellar-based asset registry for decentralized ownership records and transfer flows. Focuses on issuance, transfer, and verifiable records on Stellar.',
    tech: ['Stellar', 'JavaScript', 'Node.js', 'Blockchain APIs'],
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
    fontFamily: "'Space Grotesk', var(--font-display)",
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
          <div className="section-kicker">Projects</div>
          <h2
            className="mt-2 text-[15px] font-semibold leading-5 tracking-[-0.03em] text-foreground sm:text-[16px]"
            style={displayStyle}
          >
            Stuff I've shipped
          </h2>

          <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2">
            {topProjects.map((project, i) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="project-card group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/80 shadow-sm backdrop-blur-sm transition-all duration-400"
              >
                {/* Image preview */}
                <a
                  href={project.live || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[16/10] overflow-hidden bg-muted/30"
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                      draggable={false}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted/50 via-secondary/30 to-muted/50">
                      <Github className="h-10 w-10 text-muted-foreground/50" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>

                {/* Card body */}
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <h3
                    className="text-[13px] font-bold leading-snug tracking-tight text-foreground"
                    style={displayStyle}
                  >
                    {project.title}
                  </h3>
                  <p className="text-[10px] leading-relaxed text-muted-foreground sm:text-[11px]">
                    {project.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border/60 bg-secondary/60 px-1.5 py-0.5 text-[9px] font-medium text-foreground/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-1 flex items-center gap-2 border-t border-border/50 pt-2.5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Github
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <ExternalLink className="h-3 w-3" />
                        View
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <button
            onClick={() => navigate('/projects')}
            className="group mt-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-[11px] font-medium text-foreground/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-foreground/20 hover:bg-foreground/[0.04] hover:text-foreground hover:shadow-md sm:px-5 sm:py-2.5 sm:text-[12px]"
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
