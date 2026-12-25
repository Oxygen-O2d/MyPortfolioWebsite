import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';
import { Magnetic, ParallaxLayer } from '../../components/motion/PopOut';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="pt-28 sm:pt-36 pb-16 sm:pb-20 px-5 sm:px-8 max-w-7xl mx-auto overflow-x-clip"
    >
      {/* Top Status Eyebrow Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-rule"
      >
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-forest" />
          </span>
          <span>
            Currently:{' '}
            <strong className="text-ink font-semibold">
              {profileData.currentRole.title} @ {profileData.currentRole.company}
            </strong>{' '}
            — {profileData.currentRole.focus}
          </span>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted tabular-nums">
          Edition 2026 · 05 Case Studies
        </div>
      </motion.div>

      {/* Asymmetrical 12-Column Swiss Grid with Multi-Layer Parallax */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        {/* Left 8 Columns: Monumental Editorial Headline */}
        <ParallaxLayer offset={-34} className="lg:col-span-8">
          <motion.h1
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 210, damping: 22, delay: 0.06 }}
            className="font-editorial text-[clamp(3.6rem,9.2vw,7.4rem)] leading-[0.92] tracking-[-0.02em] text-ink mb-6"
          >
            {profileData.firstName}{' '}
            <span className="italic text-vermilion">{profileData.lastName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.14 }}
            className="font-editorial text-2xl sm:text-3xl md:text-4xl leading-[1.15] text-ink max-w-3xl mb-6"
          >
            Engineering reliable <span className="italic">AI pipelines</span>, structured{' '}
            <span className="italic">data transformation</span> workflows, and offline-first retrieval systems.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.22 }}
            className="text-base sm:text-[17px] text-graphite leading-relaxed max-w-2xl mb-9"
          >
            {profileData.shortBio}
          </motion.p>

          {/* Direct Recruiter Actions with Magnetic Hover Pull */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-paper hover:bg-vermilion text-xs font-mono uppercase tracking-[0.1em] transition-colors"
              >
                <span>Read Case Studies</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 border border-rule-strong/30 hover:border-ink text-ink text-xs font-mono uppercase tracking-[0.1em] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 border border-rule-strong/30 hover:border-ink text-ink text-xs font-mono uppercase tracking-[0.1em] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-5 py-3 border border-rule hover:border-ink text-graphite hover:text-ink text-xs font-mono uppercase tracking-[0.1em] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email / Contact</span>
              </a>
            </Magnetic>
          </motion.div>
        </ParallaxLayer>

        {/* Right 4 Columns: Architectural Dossier Ledger with Counter-Parallax */}
        <ParallaxLayer offset={-72} className="lg:col-span-4">
          <motion.aside
            initial={{ opacity: 0, y: 36, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 21, delay: 0.2 }}
            className="border border-rule bg-sheet"
            aria-label="Profile Summary Ledger"
          >
            <div className="px-5 py-3 border-b border-rule flex items-center justify-between bg-linen/60">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink font-semibold">
                Profile Ledger
              </span>
              <span className="font-mono text-[10px] text-muted">REV 12.2026</span>
            </div>

            <dl className="divide-y divide-rule">
              {profileData.ledger.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.28 + idx * 0.05, type: 'spring', stiffness: 260, damping: 24 }}
                  className="px-5 py-3.5 flex items-baseline justify-between gap-4 hover:bg-linen/40 transition-colors"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted whitespace-nowrap">
                    {item.label}
                  </dt>
                  <dd
                    className={`text-sm font-medium text-right tabular-nums ${
                      item.accent ? 'text-forest font-semibold' : 'text-ink'
                    }`}
                  >
                    {item.value}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </motion.aside>
        </ParallaxLayer>
      </div>
    </section>
  );
};
