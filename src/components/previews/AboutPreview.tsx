import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { achievements } from '@/data/achievements';
import FoundedSection from '@/components/FoundedSection';
import ShowMore from '@/components/ShowMore';

import stellarImg from '../../../ss/stellar.png';
import rumiImg from '../../../ss/rumi.png';

const workExperience = [
  {
    company: 'Self-Employed',
    role: 'Full-Stack Developer, Blockchain Engineer & Open Source Contributor',
    duration: '2026 - Present',
    logo: '/logos/self-employed.png',
  },
  {
    company: 'HUDL',
    role: 'Analyst',
    duration: 'Sep 2026 - Nov 2026',
    logo: '/logos/hudl.png',
  },
  {
    company: 'Stellar Developers Program',
    role: 'Developer',
    duration: 'Feb 2026 - Aug 2026',
    logo: stellarImg,
  },
  {
    company: 'RUMI Care',
    role: 'Documentation Intern',
    duration: 'May 2025 - Oct 2025',
    logo: rumiImg,
  }
];

const AboutPreview = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const displayStyle = { fontFamily: "'Bricolage Grotesque', var(--font-display)" };

  return (
    <section id="about" className="section-padding relative overflow-hidden !py-3 sm:!py-4 md:!py-5">
      <div ref={ref} className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* About Section */}
          <h2
            className="t-heading"
            style={displayStyle}
          >
            The lore
          </h2>

          <p className="t-sub mt-2 text-left">
            Full-stack dev, blockchain engineer and open-source contributor. I build AI and Web3 stuff that actually solves real problems, not just vibes. Placed top 2 out of 5,000+ devs in the Stellar Developers Program and earned ₹60K just for building. Now I'm locked in on TapPay, my own payments app, and honestly I'm just getting started. Fintech, automation, shipping fast: that's the whole personality.
          </p>

          {/* Work Experience Section */}
          <h2
            className="t-heading mt-8"
            style={displayStyle}
          >
            The grind
          </h2>

          <ShowMore className="mt-4" listClassName="flex flex-col gap-5" noun="roles">
            {workExperience.map((exp, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-card p-1 sm:h-14 sm:w-14">
                    <img 
                      src={exp.logo} 
                      alt={exp.company} 
                      className="h-full w-full rounded-full object-contain"
                      onError={(e) => {
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(exp.company)}&background=random`;
                      }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-[15px] font-semibold text-foreground sm:text-[16px]">
                      {exp.company}
                    </h3>
                    <p className="text-[13px] text-foreground/80 sm:text-[14px]">
                      {exp.role}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-[13px] text-muted-foreground sm:text-[14px]">
                    {exp.duration}
                  </span>
                </div>
              </div>
            ))}
          </ShowMore>

          {/* Founded / built */}
          <div className="mt-8">
            <FoundedSection />
          </div>

          {/* Achievements Section */}
          <h2
            className="t-heading mt-8"
            style={displayStyle}
          >
            Big W's
          </h2>

          <ShowMore className="mt-4" listClassName="flex flex-col gap-5" noun="wins">
            {achievements.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-start gap-4">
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
                      <h3 className="text-[15px] font-semibold text-foreground sm:text-[16px]">
                        {item.title}
                      </h3>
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
                </div>
              );
            })}
          </ShowMore>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview;
