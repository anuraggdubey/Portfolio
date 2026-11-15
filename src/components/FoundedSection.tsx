import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import TapPayLogo from './TapPayLogo';

const founded = [
  {
    name: 'TapPay',
    tag: 'Founder · 4 months deep',
    vibe: 'tap phones, money moves. no seed phrases, no cap.',
    desc: 'Multi-chain contactless payments. Tap two phones over NFC or hit an @username and it settles on-chain in about a second. I started it, I built it, and I am still shipping it.',
    status: 'Still cooking',
    live: 'https://tapxpay.vercel.app/',
    github: 'https://github.com/anuraggdubey/Tap-Pay',
  },
];

const FoundedSection = ({ titleClassName, titleStyle }: { titleClassName: string; titleStyle?: React.CSSProperties }) => (
  <div>
    <h2 className={titleClassName} style={titleStyle}>
      Things I've built & founded
    </h2>
    <p className="mt-1 text-[12px] text-muted-foreground sm:text-[13px]">
      Not just a job. These are mine, and I'm still on them.
    </p>

    <div className="mt-6 flex flex-col gap-8">
      {founded.map((item) => (
        <motion.article
          key={item.name}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-start gap-5"
        >
          <TapPayLogo className="h-16 w-16 shrink-0 text-foreground sm:h-20 sm:w-20" />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[16px] font-semibold text-foreground sm:text-[18px]">{item.name}</h3>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                {item.status}
              </span>
            </div>
            <p className="mt-0.5 text-[12px] font-medium text-foreground/80 sm:text-[13px]">
              {item.tag} · <span className="italic text-muted-foreground">{item.vibe}</span>
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">{item.desc}</p>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href={item.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[12px] font-medium text-foreground underline decoration-border underline-offset-[5px] transition-colors hover:decoration-foreground"
              >
                Visit website
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={item.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" /> Repo
              </a>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </div>
);

export default FoundedSection;
