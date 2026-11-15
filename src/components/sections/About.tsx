import { useRef } from 'react';
import { ArrowRight, Award, BriefcaseBusiness, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { achievements, type AchievementItem } from '@/data/achievements';
import FoundedSection from '@/components/FoundedSection';

import mumbaiUniImg from '../../../ss/mumbai uni.png';
import rumiImg from '../../../ss/rumi.png';
import stellarImg from '../../../ss/stellar.png';
import gdgImg from '../../../ss/gdg.png';


const education = [
  {
    year: '2021 – 2023',
    College: 'Thakur College of Arts, Science & Commerce',
    Degree: 'PCM CS',
    org: 'University Program 72%',
    image: mumbaiUniImg,
  },
  {
    year: '2023 – 2026',
    College: 'Rizvi College of Arts, Science & Commerce',
    Degree: 'Bachelors in Computer Science',
    org: 'Mumbai University GPA: 9.1/10',
    image: mumbaiUniImg,
  },
];

const experience = [
  {
    year: '2026 – Present',
    role: 'Full-Stack Developer, Blockchain Engineer & Open Source Contributor',
    org: 'Self-Employed',
    desc: 'Building full-stack and blockchain products, shipping smart contracts and apps, and contributing to open source.',
  },
  {
    year: 'Sep 2026 – Nov 2026',
    role: 'Analyst',
    org: 'HUDL',
    desc: 'Worked as a sports analyst at HUDL for two months.',
    image: '/logos/hudl.png',
  },
  {
    year: 'Feb 2026 – Aug 2026',
    role: 'Developer',
    org: 'Stellar Developers Program',
    desc: 'Built projects in the Stellar Developers Program and earned ₹60K for them, finishing in the top 2 of 5,000+ developers.',
    image: stellarImg,
  },
  {
    year: 'May 2025 – Oct 2025',
    role: 'Documentation Intern',
    org: 'RumiCare International Conference',
    desc: 'Documentation for the RumiCare International Conference.',
    image: rumiImg,
  }
];

const hackathons: HackathonEntry[] = [
  {
    title: "Syndicate by Maximor",
    venue: "Global Hackathon · AO, AI India Grants & Dodo Payments",
    duration: "Sep 2026",
    result: "🏆 Winner — track win, awarded in credits",
    desc: "Won a track at this 30-hour global hackathon with Verity — an autonomous merge gate and deterministic control environment for AI finance agents.",
    cert: null,
    image: "/logos/syndicate.png",
  },
  {
    title: "Monad Blitz Mumbai",
    venue: "Monad · Mumbai",
    duration: "Jun 2026",
    result: "🏆 Won the Socials prize",
    desc: "Won the Socials prize with TapPay — phone-to-phone contactless payments over NFC and @username on Monad.",
    cert: null,
    image: "/logos/monad.png",
  },
  {
    title: "Build & Grow AI Hackathon 2.0",
    venue: "NMIMS College · Google GDG",
    duration: "24 hours",
    result: "🔥 Top 20 Finalist",
    desc: "Reached top 20 out of hundreds of teams in a Google GDG-sponsored 24-hour AI hackathon.",
    cert: "/certificate/GDG Certificate.pdf",
    image: gdgImg,
  },
];

type EducationEntry = {
  year: string;
  College: string;
  Degree: string;
  org: string;
  image?: string;
};

type ExperienceEntry = {
  year: string;
  role: string;
  org: string;
  desc: string;
  image?: string;
};

type HackathonEntry = {
  title: string;
  venue: string;
  duration: string;
  result: string;
  desc: string;
  cert: string | null;
  image?: string;
};

const itemMotion = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.35 },
};

const displayStyle = { fontFamily: "'Space Grotesk', var(--font-display)" };

const SectionTitle = ({
  icon: Icon,
  title,
}: {
  icon: typeof GraduationCap;
  title: string;
}) => (
  <div className="flex items-center gap-1.5">
    <h3
      className="text-[15px] font-semibold leading-5 tracking-[-0.04em] text-foreground sm:text-[16px]"
      style={displayStyle}
    >
      {title}
    </h3>
    <Icon className="h-3.5 w-3.5 text-foreground/72" />
  </div>
);

const Marker = ({
  label,
  tone,
  image,
}: {
  label: string;
  tone: 'education' | 'experience' | 'hackathon';
  image?: string;
}) => {
  const toneClasses =
    tone === 'education'
      ? 'bg-[linear-gradient(135deg,hsl(var(--accent)/0.22),hsl(var(--accent2)/0.14))]'
      : tone === 'experience'
        ? 'bg-[linear-gradient(135deg,hsl(var(--accent2)/0.18),hsl(var(--accent)/0.12))]'
        : 'bg-[linear-gradient(135deg,hsl(var(--accent)/0.30),hsl(var(--accent2)/0.18))]';

  if (image && tone === 'hackathon') {
    return (
      <div className="mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-border/80 bg-card">
        <img src={image} alt={label} loading="lazy" className="h-full w-full object-cover" />
      </div>
    );
  }

  if (image) {
    return (
      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border/80 bg-card p-[3px] shadow-[0_4px_12px_hsl(var(--foreground)/0.06)]`}>
        <img src={image} alt={label} className="h-full w-full rounded-full object-contain" />
      </div>
    );
  }

  return (
    <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border/80 text-[9px] font-semibold text-foreground shadow-[0_4px_12px_hsl(var(--foreground)/0.06)] ${toneClasses}`}>
      {label}
    </div>
  );
};

const EducationSection = ({ items }: { items: EducationEntry[] }) => (
  <motion.section
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.4 }}
    className="mt-12"
  >
    <SectionTitle icon={GraduationCap} title="Education" />
    <div className="mt-5 space-y-5">
      {items.map((item, index) => (
        <motion.div
          key={`${item.College}-${item.year}`}
          {...itemMotion}
          transition={{ duration: 0.35, delay: index * 0.04 }}
          className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-2.5"
        >
          <Marker label={index === 0 ? 'TC' : 'RC'} tone="education" image={item.image} />
          <div className="min-w-0">
            <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <p
                  className="text-[13px] font-semibold leading-5 tracking-[-0.03em] text-foreground"
                  style={displayStyle}
                >
                  {item.College}
                </p>
                <p className="text-[12px] leading-5 text-muted-foreground">{item.Degree}</p>
                <p className="text-[12px] leading-5 text-foreground/86">{item.org}</p>
              </div>
              <p className="shrink-0 pt-0.5 text-[12px] leading-5 text-muted-foreground sm:text-right">{item.year}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.section>
);

const ExperienceSection = ({ items }: { items: ExperienceEntry[] }) => (
  <motion.section
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.4 }}
    className="mt-14"
  >
    <SectionTitle icon={BriefcaseBusiness} title="Experience" />
    <div className="mt-5 space-y-6">
      {items.map((item, index) => (
        <motion.div
          key={`${item.role}-${item.year}`}
          {...itemMotion}
          transition={{ duration: 0.35, delay: index * 0.04 }}
          className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-2.5"
        >
          <Marker label={item.role.slice(0, 2).toUpperCase()} tone="experience" image={item.image} />
          <div className="min-w-0">
            <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <p
                  className="text-[16px] font-semibold leading-6 tracking-[-0.03em] text-foreground"
                  style={displayStyle}
                >
                  {item.role}
                </p>
                <p className="text-[12px] leading-5 text-muted-foreground">{item.org}</p>
              </div>
              <p className="shrink-0 pt-0.5 text-[12px] leading-5 text-muted-foreground sm:text-right">{item.year}</p>
            </div>
            <p className="mt-0.5 max-w-[58ch] text-justify text-[12px] leading-5 text-foreground/86">{item.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.section>
);

const HackathonsSection = ({ items }: { items: HackathonEntry[] }) => (
  <motion.section
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.4 }}
    className="mt-14"
  >
    <SectionTitle icon={Trophy} title="Hackathons" />
    <div className="mt-5 space-y-6">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          {...itemMotion}
          transition={{ duration: 0.35, delay: index * 0.04 }}
          className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-3"
        >
          <Marker label={item.title.slice(0, 2).toUpperCase()} tone="hackathon" image={item.image} />
          <div className="min-w-0">
            <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <p
                  className="text-[16px] font-semibold leading-6 tracking-[-0.03em] text-foreground"
                  style={displayStyle}
                >
                  {item.title}
                </p>
                <p className="text-[12px] leading-5 text-muted-foreground">{item.venue}</p>
              </div>
              <p className="shrink-0 pt-0.5 text-[12px] leading-5 text-muted-foreground sm:text-right">{item.duration}</p>
            </div>
            <p className="mt-0.5 text-[12px] font-medium leading-5 text-foreground/92">{item.result}</p>
            <p className="max-w-[60ch] text-justify text-[12px] leading-5 text-foreground/86">{item.desc}</p>
            {item.cert && (
              <a
                href={item.cert}
                download
                className="group mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-foreground/70 underline decoration-border underline-offset-[3px] transition-all duration-300 hover:gap-1.5 hover:text-foreground"
              >
                View certificate <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  </motion.section>
);

const AchievementsSection = ({ items }: { items: AchievementItem[] }) => (
  <motion.section
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.4 }}
    className="mt-14"
  >
    <SectionTitle icon={Award} title="Wins" />
    <div className="mt-5 flex flex-col gap-5">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.title}
            {...itemMotion}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            className="flex items-start gap-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card sm:h-14 sm:w-14 mt-0.5">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.title)}&background=random`;
                  }}
                />
              ) : Icon ? (
                <Icon className="h-5 w-5 text-foreground sm:h-6 sm:w-6" />
              ) : null}
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <p
                  className="text-[15px] font-semibold leading-snug text-foreground sm:text-[16px]"
                  style={displayStyle}
                >
                  {item.title}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
                    title={item.linkLabel || 'View link'}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <p className="text-[13px] text-foreground/80 sm:text-[14px]">
                {item.org}
              </p>
              {item.desc && (
                <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
                  {item.desc}
                </p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  </motion.section>
);

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative !py-8 sm:!py-10 md:!py-12">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        <div className="section-kicker">About</div>

        <div className="mt-4">
          <h2
            className="text-[15px] font-semibold leading-5 tracking-[-0.03em] text-foreground sm:text-[16px]"
            style={displayStyle}
          >
            Hey, Anurag here.
          </h2>
          <p className="mt-2 text-justify text-[12px] leading-[1.7] text-muted-foreground sm:text-[13px]">
            I'm a Web2 & Web3 dev building clean, dependable stuff across payments, AI and blockchain. Turning ideas into real products people actually use is what I live for. When I'm not building, I'm watching shows or playing sports. Right now I'm locked in on tech and open source. Wanna talk work, or anything else? Hit me up.
          </p>
          <a
            href="https://drive.google.com/file/d/1bt9Tsu6Tbvujwo0l1flfq3fJDG0jgrYv/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-foreground/70 underline decoration-border underline-offset-[3px] transition-all duration-300 hover:gap-1.5 hover:text-foreground"
          >
            Download resume <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>

        <EducationSection items={education} />
        <ExperienceSection items={experience} />
        <div className="mt-14">
          <FoundedSection
            titleClassName="text-[15px] font-semibold leading-5 tracking-[-0.04em] text-foreground sm:text-[16px]"
            titleStyle={displayStyle}
          />
        </div>
        <AchievementsSection items={achievements} />
        <HackathonsSection items={hackathons} />
      </motion.div>
    </section>
  );
};

export default About;
