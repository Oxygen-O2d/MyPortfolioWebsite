import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';
import { Magnetic, ParallaxLayer } from '../../components/motion/PopOut';

export const Hero: React.FC = () => {
  const kpis = [
    { sec: 'SEC.01 // STATUS', value: 'Forestallers', sub: 'AI & Data Intern', cls: 'text-2xl' },
    { sec: 'SEC.02 // ACADEMICS', value: '9.48', sub: 'CGPA · Rank #3', cls: 'text-3xl tabular-nums' },
    { sec: 'SEC.03 // LEADERSHIP', value: 'GDG Lead', sub: 'Tech & AI/ML Co-Head', cls: 'text-2xl' },
    { sec: 'SEC.04 // AMAZON ML', value: '#599', sub: 'of ~2,000 Teams', cls: 'text-3xl tabular-nums' },
  ];

  return (
    <section id="hero" className="pt-10 sm:pt-14 pb-14 px-4 sm:px-8 max-w-7xl mx-auto overflow-x-clip">
      {/* Live Industrial Status Banner */}
      <motion.div
        initial={{ opacity: 0, x: -24, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="mb-8 inline-flex flex-wrap items-center gap-3 px-4 py-2 bg-cobalt text-white border-2 border-pitch bp-shadow-sm font-mono text-xs font-semibold uppercase tracking-wide"
      >
        <span className="w-2.5 h-2.5 bg-white inline-block animate-pulse" aria-hidden="true" />
        <span>ACTIVE: INTERN @ FORESTALLERS — AI PIPELINES &amp; DATA TRANSFORMATION</span>
      </motion.div>

      {/* Drafting Sheet Hero Block with Parallax */}
      <ParallaxLayer offset={-28}>
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 210, damping: 22, delay: 0.06 }}
          className="bg-white border-2 border-pitch bp-shadow p-6 sm:p-10 md:p-12 mb-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b-2 border-pitch font-mono text-[11px] font-bold uppercase tracking-wider text-pitch/70">
            <span>DWG NO. PT-2026-REV.C</span>
            <span>SURAT, IN · B.E. COMPUTER SCIENCE</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.14 }}
            className="font-display font-bold text-[clamp(3rem,8.5vw,6.8rem)] leading-[0.92] tracking-[-0.04em] uppercase text-pitch mb-6"
          >
            Pratham <span className="text-cobalt">Tailor</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.22 }}
            className="text-lg sm:text-xl font-medium text-pitch/85 leading-relaxed max-w-3xl mb-8"
          >
            {profileData.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.28 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 bg-cobalt text-white border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>Inspect 05 Specs</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 bg-white text-pitch border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 bg-white text-pitch border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-5 py-3 bg-pitch text-white border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>Contact</span>
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </ParallaxLayer>

      {/* 4 Stamp KPI Blocks with Staggered Pop-Out & Counter-Parallax */}
      <ParallaxLayer offset={-54}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((k, idx) => (
            <motion.div
              key={k.sec}
              initial={{ opacity: 0, y: 28, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 360, damping: 20 } }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.28 + idx * 0.07 }}
              className="bg-white border-2 border-pitch bp-shadow-sm p-5"
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-cobalt mb-1">
                {k.sec}
              </div>
              <div className={`font-display font-bold text-pitch ${k.cls}`}>{k.value}</div>
              <div className="font-mono text-xs text-pitch/70 mt-1">{k.sub}</div>
            </motion.div>
          ))}
        </div>
      </ParallaxLayer>
    </section>
  );
};
