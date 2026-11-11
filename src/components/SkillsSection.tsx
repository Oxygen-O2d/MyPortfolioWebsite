import React from 'react';
import { skillCategories } from '../data/skills';
import { Cpu, Eye, Code, Wrench } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 1:
        return <Eye className="w-5 h-5 text-cyan-400" />;
      case 2:
        return <Code className="w-5 h-5 text-emerald-400" />;
      default:
        return <Wrench className="w-5 h-5 text-slate-300" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-6 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="mb-12 pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
          <Cpu className="w-4 h-4" />
          <span>03 / Technical Mastery</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Skills & Systems Stack
        </h2>
        <p className="text-sm sm:text-base text-slate-400 mt-1 max-w-xl">
          Engineered for high-throughput production deployment and algorithmic rigor.
        </p>
      </div>

      {/* 4-Quadrant Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, idx) => (
          <div
            key={category.title}
            className="glass-panel p-6 sm:p-7 rounded-2xl border border-white/[0.08] hover:border-white/[0.14] transition-all flex flex-col justify-between"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  {getCategoryIcon(idx)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Skills List */}
              <div className="mt-5 space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3 rounded-xl bg-black/25 border border-white/[0.04] hover:border-white/[0.09] transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs sm:text-sm font-semibold text-slate-100">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {skill.level}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-400 leading-normal">
                      {skill.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
