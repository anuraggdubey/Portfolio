import { Award, LucideIcon, Sparkles, Trophy } from 'lucide-react';
import stellarImg from '../../ss/stellar.png';
import execraImg from '../../ss/execra.png';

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
    image: stellarImg,
    icon: Sparkles,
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
    title: 'Global Hackathon Winner — Syndicate by Maximor',
    tag: '🏆 1st Place Global',
    org: 'AO (Agent Orchestrator) · AI India Grants · Dodo Payments',
    desc: 'Won global hackathon for building Verity — an autonomous merge gate with deterministic controls and structured repair for AI finance agents.',
    link: 'https://github.com/anuraggdubey/verity',
    linkLabel: 'View Verity on GitHub',
    icon: Trophy,
  },
  {
    title: 'Intercollegiate Sports Champion',
    tag: 'Champion',
    org: 'Intercollegiate Tournaments',
    desc: '2× Volleyball Intercollegiate Tournament Winner and 1× Cricket Intercollegiate Tournament Winner representing college sports teams.',
    icon: Trophy,
  },
];
