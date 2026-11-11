import React from 'react';
import { experienceData } from '../data/experience';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="mb-12 pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
          <Briefcase className="w-4 h-4" />
          <span>02 / Experience & Leadership</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Engineering & Community Impact
        </h2>
        <p className="text-sm sm:text-base text-slate-400 mt-1 max-w-xl">
          Open-source development, computer vision research, and technical mentorship.
        </p>
      </div>

      {/* Scannable Experience Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-3 before:bottom-3 before:w-[2px] before:bg-white/[0.08]">
        {experienceData.map((item) => (
          <div key={item.id} className="relative group">
            {/* Timeline node */}
            <div className="absolute -left-6 sm:-left-8 top-1.5 w-5 h-5 rounded-full bg-surface-100 border border-emerald-500/40 text-emerald-400 flex items-center justify-center group-hover:border-emerald-400 group-hover:scale-110 transition-all">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>

            <div className="glass-panel p-6 sm:p-7 rounded-2xl border border-white/[0.08] hover:border-white/[0.14] transition-all">
              {/* Header: Role, Org, Badges */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {item.role}
                  </h3>
                  <div className="text-sm font-semibold text-emerald-400">
                    {item.organization}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.period}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.location}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 border border-white/[0.08]">
                    {item.type}
                  </span>
                </div>
              </div>

              {/* Description Bullets */}
              <ul className="space-y-2 mb-5">
                {item.description.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-2 flex-shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.05]">
                {item.technologies.map((tech) => (
                  <span key={tech} className="badge-tech px-2 py-0.5 rounded text-[11px]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
