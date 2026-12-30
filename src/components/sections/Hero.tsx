import { ExternalLink, FileText, Github, Linkedin, Mail, MapPin, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ContourBand from '../ContourBand';
import { resumeUrl } from '@/lib/links';
import { ambassadorOrganizations } from '@/data/ambassadors';
import mainPic from '../../../ss/avatar.png';

const socials = [
  { label: 'Github', href: 'https://github.com/anuraggdubey', icon: Github },
  { label: 'LinkedIn', href: 'https://in.linkedin.com/in/anurag-dubey-407435349', icon: Linkedin },
  { label: 'X / Twitter', href: 'https://x.com/anuraggdubeyy', icon: Twitter },
  { label: 'Email', href: 'mailto:dubeyanurag3925@gmail.com', icon: Mail },
];

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="section-padding relative overflow-hidden !pb-2 !pt-10 sm:!pb-3 md:!pt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="mx-auto w-full"
      >
        <ContourBand />
        <div className="flex items-start gap-4 sm:gap-7">
          <img
            src={mainPic}
            alt="Anurag Dubey"
            className="aspect-square h-24 w-24 shrink-0 rounded-full object-cover shadow-[0_8px_24px_hsl(var(--foreground)/0.1)] sm:h-28 sm:w-28"
            draggable={false}
          />

          <div className="min-w-0 pt-1 sm:pt-2">
            <h1 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Anurag Dubey
            </h1>
            <p className="t-sub mt-1">
              Full-stack developer · Web2 & Web3
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-border bg-secondary/50 px-2.5 py-1 font-sans text-[11px] font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Resume
                <FileText className="h-3.5 w-3.5" />
              </a>
              <button
                onClick={() => navigate('/contact')}
                className="rounded-[6px] border border-foreground/75 bg-background px-2.5 py-1 font-sans text-[11px] font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                Contact
              </button>
            </div>
          </div>
        </div>

        <p className="t-sub mt-5">
          I’m a full-stack developer and blockchain engineer based in Mumbai. I founded TapPay to make crypto payments as simple as tapping two phones together.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] font-medium text-foreground/80">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
          Building TapPay
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground sm:text-[14px]">
          <MapPin className="h-3.5 w-3.5" />
          Mumbai, India
          <span className="text-muted-foreground/50 text-[10px] mx-1">•</span>
          <span>Ambassador: {ambassadorOrganizations.map(({ name }) => name).join(' & ')}</span>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <button
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-1.5 rounded-full bg-secondary/60 px-2.5 py-1 font-sans text-[11px] font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Projects
            <ExternalLink className="h-3.5 w-3.5" />
          </button>

          <div className="mx-1 h-5 w-px bg-border" />

          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary hover:text-foreground hover:shadow-[0_2px_8px_hsl(var(--foreground)/0.08)]"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
