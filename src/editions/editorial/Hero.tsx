import React from 'react';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Top Status Eyebrow Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-rule">
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-forest" />
          </span>
          <span>
            Currently: <strong className="text-ink font-semibold">{profileData.currentRole.title} @ {profileData.currentRole.company}</strong> — {profileData.currentRole.focus}
          </span>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted tabular-nums">
          Edition 2026 · 05 Case Studies
        </div>
      </div>

      {/* Asymmetrical 12-Column Swiss Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        {/* Left 8 Columns: Monumental Editorial Headline */}
        <div className="lg:col-span-8">
          <h1 className="font-editorial text-[clamp(3.6rem,9.2vw,7.4rem)] leading-[0.92] tracking-[-0.02em] text-ink mb-6">
            {profileData.firstName}{' '}
            <span className="italic text-vermilion">{profileData.lastName}</span>
          </h1>

          <p className="font-editorial text-2xl sm:text-3xl md:text-4xl leading-[1.15] text-ink max-w-3xl mb-6">
            Engineering reliable <span className="italic">AI pipelines</span>, structured{' '}
            <span className="italic">data transformation</span> workflows, and offline-first retrieval systems.
          </p>

          <p className="text-base sm:text-[17px] text-graphite leading-relaxed max-w-2xl mb-9">
            {profileData.shortBio}
          </p>

          {/* Direct Recruiter Actions — Crisp Monochrome Swiss Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-paper hover:bg-vermilion text-xs font-mono uppercase tracking-[0.1em] transition-colors"
            >
              <span>Read Case Studies</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href={profileData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 border border-rule-strong/30 hover:border-ink text-ink text-xs font-mono uppercase tracking-[0.1em] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={profileData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 border border-rule-strong/30 hover:border-ink text-ink text-xs font-mono uppercase tracking-[0.1em] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-5 py-3 border border-rule hover:border-ink text-graphite hover:text-ink text-xs font-mono uppercase tracking-[0.1em] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email / Contact</span>
            </a>
          </div>
        </div>

        {/* Right 4 Columns: Architectural Dossier Ledger */}
        <aside className="lg:col-span-4 border border-rule bg-sheet" aria-label="Profile Summary Ledger">
          <div className="px-5 py-3 border-b border-rule flex items-center justify-between bg-linen/60">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink font-semibold">
              Profile Ledger
            </span>
            <span className="font-mono text-[10px] text-muted">REV 12.2026</span>
          </div>

          <dl className="divide-y divide-rule">
            {profileData.ledger.map((item) => (
              <div key={item.label} className="px-5 py-3.5 flex items-baseline justify-between gap-4">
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
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
};
