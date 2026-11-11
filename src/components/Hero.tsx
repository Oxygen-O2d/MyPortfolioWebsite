import React from 'react';
import { ArrowDown, Github, Linkedin, FileText, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-6 sm:px-8">
      {/* Subtle radial glow background behind hero */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-emerald-500/[0.07] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-cyan-500/[0.05] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 text-emerald-400 text-xs font-mono tracking-tight mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Available for AI/ML Engineering & Systems Roles</span>
        </div>

        {/* Primary Identity */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-4">
          {profileData.name}
        </h1>

        <p className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-300 tracking-tight mb-6">
          {profileData.engineeringFocus}
        </p>

        {/* Narrative Bio */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 leading-relaxed font-normal mb-10">
          {profileData.shortBio}
        </p>

        {/* Immediate Recruiter Action Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16">
          <a
            href="#work"
            className="px-6 py-3 rounded-xl bg-emerald-500 text-black font-semibold text-sm hover:bg-emerald-400 transition-all shadow-glow flex items-center gap-2"
          >
            <span>Explore Case Studies</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href={profileData.socialLinks.resume}
            className="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 border border-white/[0.12] text-sm font-medium transition-all flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-emerald-400" />
            <span>Resume PDF</span>
          </a>

          <a
            href={profileData.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 border border-white/[0.12] text-sm font-medium transition-all flex items-center gap-2"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4 text-slate-300" />
            <span>GitHub</span>
          </a>

          <a
            href={profileData.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 border border-white/[0.12] text-sm font-medium transition-all flex items-center gap-2"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4 text-cyan-400" />
            <span>LinkedIn</span>
          </a>

          <a
            href="#contact"
            className="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 border border-white/[0.12] text-sm font-medium transition-all flex items-center gap-2"
          >
            <Mail className="w-4 h-4 text-slate-300" />
            <span>Contact</span>
          </a>
        </div>

        {/* High-Contrast Bento Stat Pills (Recruiter 60-second glance) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto text-left">
          {profileData.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-xl p-4 border border-white/[0.08] hover:border-emerald-500/30 transition-all group"
            >
              <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-300 mt-1">
                {stat.label}
              </div>
              {stat.subtext && (
                <div className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                  {stat.subtext}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
