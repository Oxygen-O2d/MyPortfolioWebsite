import React from 'react';
import { skillCategories } from '../data/skills';
import { PopOut } from './motion/PopOut';

export const SkillsSection: React.FC = () => (
  <section id="skills" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
    <PopOut distance={24} scaleFrom={0.96} className="mb-8">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-2">
        04 · Skills
      </p>
      <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
        Technical <span className="text-cobalt">Skills</span>
      </h2>
    </PopOut>

    {/* Flatter 1px-bordered grid without level badges */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {skillCategories.map((cat, idx) => (
        <PopOut
          key={cat.id}
          delay={Math.min(idx * 0.06, 0.22)}
          distance={26}
          scaleFrom={0.96}
          className="h-full"
        >
          <div className="bg-white border border-pitch/30 flex flex-col h-full">
            <div className="px-5 py-3.5 border-b border-pitch/20 bg-blueprint/50 flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-lg text-pitch">{cat.title}</h3>
              <span className="font-mono text-xs font-bold text-cobalt tabular-nums">
                0{idx + 1}
              </span>
            </div>
            <div className="p-5 divide-y divide-pitch/15">
              {cat.skills.map((s) => (
                <div key={s.name} className="py-3 first:pt-0 last:pb-0">
                  <div className="font-display font-bold text-base text-pitch mb-0.5">
                    {s.name}
                  </div>
                  <p className="text-sm text-pitch/80 leading-relaxed">{s.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </PopOut>
      ))}
    </div>
  </section>
);
