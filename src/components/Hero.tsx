import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileDown } from 'lucide-react';
import { profileData } from '../data/profile';
import { Magnetic, ParallaxLayer } from './motion/PopOut';

export const Hero: React.FC = () => {
  const stats = [
    { label: 'Current role', value: 'Forestallers', sub: 'AI & Data Intern', cls: 'text-2xl' },
    { label: 'Academics', value: '9.48', sub: 'CGPA · Institute Rank 3', cls: 'text-3xl tabular-nums' },
    { label: 'Leadership', value: 'GDG Lead', sub: 'Tech & AI/ML Co-Head', cls: 'text-2xl' },
    { label: 'Amazon ML Hackathon', value: '#599', sub: 'of ~2,000 teams', cls: 'text-3xl tabular-nums' },
  ];

  return (
    <section
      id="hero"
      className="pt-10 sm:pt-14 pb-14 px-4 sm:px-8 max-w-7xl mx-auto overflow-x-clip"
    >
      {/* Status Banner */}
      <motion.div
        initial={{ opacity: 0, x: -20, scale: 0.97 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="mb-8 inline-flex flex-wrap items-center gap-2.5 px-4 py-2 bg-cobalt text-white border-2 border-pitch bp-shadow-sm font-mono text-xs font-bold uppercase tracking-wide"
      >
        <span className="w-2.5 h-2.5 bg-white inline-block animate-pulse" aria-hidden="true" />
        <span>Intern at Forestallers — AI Pipelines &amp; Data Transformation</span>
      </motion.div>

      {/* Main Hero Card (heavy emphasis border & shadow) */}
      <ParallaxLayer offset={-24}>
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 210, damping: 22, delay: 0.05 }}
          className="bg-white border-2 border-pitch bp-shadow p-6 sm:p-10 md:p-12 mb-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b-2 border-pitch font-mono text-xs font-bold uppercase tracking-wide text-pitch/80">
            <span>B.E. Computer Engineering (GTU)</span>
            <span>Surat, India</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-8 min-w-0">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.12 }}
                className="font-display font-bold text-[clamp(3rem,8.5vw,6.6rem)] leading-[0.94] tracking-[-0.04em] uppercase text-pitch mb-6"
              >
                Pratham <span className="text-cobalt">Tailor</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.2 }}
                className="text-lg sm:text-xl font-medium text-pitch leading-relaxed max-w-3xl mb-8"
              >
                {profileData.shortBio}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 230, damping: 22, delay: 0.16 }}
              className="order-first lg:order-last lg:col-span-4 flex lg:justify-end"
            >
              <div className="w-28 sm:w-36 lg:w-full lg:max-w-[280px] aspect-square border-2 border-pitch bp-shadow-sm bg-blueprint overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}avatar.jpg`}
                  alt="Pratham Tailor voxel avatar portrait"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.26 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 bg-cobalt text-white border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>View projects</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={profileData.socialLinks.resume}
                download="Pratham-Tailor-Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white text-pitch border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>Download résumé</span>
              </a>
            </Magnetic>

            <Magnetic strength={0.18}>
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 bg-white text-pitch border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic strength={0.18}>
              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 bg-white text-pitch border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic strength={0.18}>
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

      {/* 4 Summary Stat Cards */}
      <ParallaxLayer offset={-46}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -3, transition: { type: 'spring', stiffness: 360, damping: 20 } }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.28 + idx * 0.06 }}
              className="bg-white border-2 border-pitch bp-shadow-sm p-5"
            >
              <div className="font-mono text-xs font-bold uppercase tracking-wide text-cobalt mb-1">
                {s.label}
              </div>
              <div className={`font-display font-bold text-pitch ${s.cls}`}>{s.value}</div>
              <div className="text-sm text-pitch/80 mt-1">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </ParallaxLayer>
    </section>
  );
};
