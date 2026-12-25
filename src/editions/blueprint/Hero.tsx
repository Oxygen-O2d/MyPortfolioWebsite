import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="pt-10 sm:pt-14 pb-16 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Live Industrial Status Banner */}
      <div className="mb-8 inline-flex flex-wrap items-center gap-3 px-4 py-2 bg-cobalt text-white border-2 border-pitch bp-shadow-sm font-mono text-xs font-semibold uppercase tracking-wide">
        <span className="w-2.5 h-2.5 bg-white inline-block" aria-hidden="true" />
        <span>ACTIVE: INTERN @ FORESTALLERS — AI PIPELINES &amp; DATA TRANSFORMATION</span>
      </div>

      {/* Drafting Sheet Hero Block */}
      <div className="bg-white border-2 border-pitch bp-shadow p-6 sm:p-10 md:p-12 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b-2 border-pitch font-mono text-[11px] font-bold uppercase tracking-wider text-pitch/70">
          <span>DWG NO. PT-2026-REV.C</span>
          <span>SURAT, IN · B.E. COMPUTER SCIENCE</span>
        </div>

        <h1 className="font-display font-bold text-[clamp(3rem,8.5vw,6.8rem)] leading-[0.92] tracking-[-0.04em] uppercase text-pitch mb-6">
          Pratham <span className="text-cobalt">Tailor</span>
        </h1>

        <p className="text-lg sm:text-xl font-medium text-pitch/85 leading-relaxed max-w-3xl mb-8">
          {profileData.shortBio}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cobalt text-white border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
          >
            <span>Inspect 05 Specs</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href={profileData.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-3 bg-white text-pitch border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={profileData.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-3 bg-white text-pitch border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 py-3 bg-pitch text-white border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase tracking-wider"
          >
            <span>Contact</span>
          </a>
        </div>
      </div>

      {/* 4 Stamp KPI Blocks */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-pitch bp-shadow-sm p-5">
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-cobalt mb-1">
            SEC.01 // STATUS
          </div>
          <div className="font-display text-2xl font-bold text-pitch">Forestallers</div>
          <div className="font-mono text-xs text-pitch/70 mt-1">AI &amp; Data Intern</div>
        </div>

        <div className="bg-white border-2 border-pitch bp-shadow-sm p-5">
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-cobalt mb-1">
            SEC.02 // ACADEMICS
          </div>
          <div className="font-display text-3xl font-bold text-pitch tabular-nums">9.48</div>
          <div className="font-mono text-xs text-pitch/70 mt-1">CGPA · Rank #3</div>
        </div>

        <div className="bg-white border-2 border-pitch bp-shadow-sm p-5">
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-cobalt mb-1">
            SEC.03 // LEADERSHIP
          </div>
          <div className="font-display text-2xl font-bold text-pitch">GDG Lead</div>
          <div className="font-mono text-xs text-pitch/70 mt-1">Tech &amp; AI/ML Co-Head</div>
        </div>

        <div className="bg-white border-2 border-pitch bp-shadow-sm p-5">
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-cobalt mb-1">
            SEC.04 // AMAZON ML
          </div>
          <div className="font-display text-3xl font-bold text-pitch tabular-nums">#599</div>
          <div className="font-mono text-xs text-pitch/70 mt-1">of ~2,000 Teams</div>
        </div>
      </div>
    </section>
  );
};
