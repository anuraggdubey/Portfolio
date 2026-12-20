import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import AboutPreview from '@/components/previews/AboutPreview';
import SkillsPreview from '@/components/previews/SkillsPreview';
import ProjectsPreview from '@/components/previews/ProjectsPreview';
import GithubActivity from '@/components/GithubActivity';
import ClicksPreview from '@/components/previews/ClicksPreview';
import ContactPreview from '@/components/previews/ContactPreview';
import Footer from '@/components/sections/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import Seo from '@/components/Seo';

const Index = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Seo
        title="Anurag Dubey | Full-Stack Developer Portfolio"
        description="Explore Anurag Dubey's portfolio, featured projects, technical skills, and contact details for full-stack web development work."
        path="/"
      />
      <ScrollProgress />
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Hero />
        <AboutPreview />
        <SkillsPreview />
        <ProjectsPreview />
        <GithubActivity />
        <ClicksPreview />
        <ContactPreview />
      </motion.main>
      <Footer />
    </>
  );
};

export default Index;
