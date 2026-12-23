import { Award, LucideIcon, Sparkles, Trophy } from 'lucide-react';
import stellarImg from '../../ss/stellar.png';
import execraImg from '../../ss/execra.png';
import gdgImg from '../../ss/gdg.png';

export interface AchievementItem {
  title: string;
  tag: string;
  org: string;
  desc: string;
  link?: string;
  linkLabel?: string;
  icon?: LucideIcon;
  image?: string;
}

export const achievements: AchievementItem[] = [
  {
    title: 'Top 2 in Stellar Developers Program',
    tag: 'Top 2 of 5,000+',
    org: 'Stellar Developers Program',
    desc: 'Ranked in the top 2 out of 5,000+ developers in the Stellar Developers Program, and earned ₹60K for the projects I built.',
    link: '/proof/stellar-top-2-proof.jpg',
    linkLabel: 'View proof',
    image: stellarImg,
    icon: Sparkles,
  },
  {
    title: 'Selected for Codex for Open Source',
    tag: 'Selected',
    org: 'OpenAI',
    desc: 'Selected by OpenAI for Codex for Open Source, a program that supports open-source software maintainers.',
    link: '/proof/codex-open-source-proof.png',
    linkLabel: 'View proof',
    icon: Sparkles,
  },
  {
    title: '1x Grant Recipient',
    tag: '$500 Grant',
    org: 'Waterfall Fund',
    desc: 'Received a $500 grant for building Restore Grill, a free browser app to practice losing and restoring a Bitcoin wallet on Signet, including scam drills built to be translated.',
    link: 'https://restorexgrill.vercel.app',
    linkLabel: 'Open Restore Grill',
    image: '/logos/waterfall-fund.svg',
    icon: Award,
  },
  {
    title: 'Stellar InstaAwards Grant Selection',
    tag: 'Grant Selected',
    org: 'Stellar Mastery Program',
    desc: 'Execra6 project got selected for applying in Stellar InstaAwards grants, developed during the intensive Stellar Mastery Program.',
    link: 'https://github.com/anuraggdubey/Execra6',
    linkLabel: 'View Execra6',
    image: execraImg,
    icon: Award,
  },
  {
    title: 'Winner — Syndicate by Maximor',
    tag: '🏆 Track Winner',
    org: 'Global Hackathon · AO, AI India Grants & Dodo Payments',
    desc: 'Won a track at the global hackathon (awarded in credits) for building Verity — an autonomous merge gate with deterministic controls and structured repair for AI finance agents.',
    link: 'https://github.com/anuraggdubey/verity',
    linkLabel: 'View Verity on GitHub',
    image: '/logos/syndicate.png',
    icon: Trophy,
  },
  {
    title: 'Socials Prize — Monad Blitz Mumbai',
    tag: '🏆 Socials Prize',
    org: 'Monad Blitz · Mumbai',
    desc: 'Won the Socials prize for TapPay, a phone-to-phone contactless payments app built on Monad.',
    link: 'https://github.com/anuraggdubey/Tap-Pay',
    linkLabel: 'View TapPay on GitHub',
    image: '/logos/monad.png',
    icon: Trophy,
  },
  {
    title: 'Top 20 Finalist — Build & Grow AI Hackathon 2.0',
    tag: '🔥 Top 20',
    org: 'NMIMS · Google GDG',
    desc: 'Reached the top 20 out of hundreds of teams in a 24-hour AI hackathon sponsored by Google GDG.',
    image: gdgImg,
    icon: Award,
  },
  {
    title: 'Intercollegiate Sports Champion',
    tag: 'Champion',
    org: 'Intercollegiate Tournaments',
    desc: '2× Volleyball Intercollegiate Tournament Winner and 1× Cricket Intercollegiate Tournament Winner representing college sports teams.',
    icon: Trophy,
  },
];
