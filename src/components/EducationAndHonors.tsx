import React from 'react';
import { educationData } from '../data/education';
import { awardsData } from '../data/awards';
import { GraduationCap, Award, Trophy, CheckCircle2, Star } from 'lucide-react';

export const EducationAndHonors: React.FC = () => {
  return (
    <section id="education" className="py-24 px-6 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="mb-12 pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>03 / Education & Achievements</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Academic Standing & Honors
        </h2>
        <p className="text-sm sm:text-base text-slate-400 mt-1 max-w-xl">
          Top-tier academic performance, nationwide hackathon placement, and developer community recognition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Education */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>

          <div className="space-y-4">
            {educationData.map((edu, idx) => (
              <div
                key={idx}
                className={`glass-panel p-6 rounded-2xl border transition-all ${
                  edu.rank ? 'border-emerald-500/30' : 'border-white/[0.08]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {edu.degree}
                    </h3>
                    <div className="text-sm font-semibold text-emerald-400">
                      {edu.institute}
                    </div>
                    <div className="text-xs text-slate-400">
                      {edu.field} · {edu.location}
                    </div>
                  </div>

                  <div className="text-right sm:self-start">
                    <span className="inline-block font-mono text-base font-bold text-emerald-300 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      {edu.score}
                    </span>
                    <div className="text-[11px] font-mono text-slate-400 mt-1">
                      {edu.period}
                    </div>
                  </div>
                </div>

                {edu.rank && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono font-semibold my-2">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{edu.rank}</span>
                  </div>
                )}

                <ul className="space-y-1.5 mt-3 pt-3 border-t border-white/[0.05]">
                  {edu.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="text-xs text-slate-400 leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-1.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Awards & Competitions */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Trophy className="w-4 h-4" />
            <span>Honors & Hackathons</span>
          </div>

          <div className="space-y-4">
            {awardsData.map((award, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/[0.08] hover:border-white/[0.14] transition-all"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] mt-0.5">
                      <Award className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">
                        {award.title}
                      </h3>
                      <div className="text-xs text-slate-400">
                        {award.organization}
                      </div>
                    </div>
                  </div>

                  {award.metric && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-semibold whitespace-nowrap">
                      {award.metric}
                    </span>
                  )}
                </div>

                <div className="text-xs font-semibold text-slate-200 mt-2 mb-3 bg-black/30 p-2.5 rounded-lg border border-white/[0.04]">
                  {award.achievement}
                </div>

                <ul className="space-y-1.5">
                  {award.details.map((detail, dIdx) => (
                    <li key={dIdx} className="text-xs text-slate-400 leading-relaxed flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
