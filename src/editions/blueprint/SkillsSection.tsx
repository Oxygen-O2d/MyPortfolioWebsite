import React from 'react';
import { skillCategories } from '../../data/skills';
import { PopOut } from '../../components/motion/PopOut';

export const SkillsSection: React.FC = () => (
  <section id="skills" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
    <PopOut distance={28} scaleFrom={0.94} className="mb-8">
      <span className="inline-block px-2.5 py-1 bg-pitch text-white font-mono text-[11px] font-bold uppercase mb-3">
        SECTION 04 // SKILLS MATRIX
      </span>
      <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
        Technical <span className="text-cobalt">Inventory</span>
      </h2>
    </PopOut>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {skillCategories.map((cat, idx) => (
        <PopOut
          key={cat.id}
          delay={Math.min(idx * 0.09, 0.28)}
          distance={42}
          scaleFrom={0.9}
          tiltIn
          className="h-full"
        >
          <div className="bg-white border-2 border-pitch bp-shadow flex flex-col h-full">
            <div className="px-5 py-3 bg-pitch text-white border-b-2 border-pitch flex items-center justify-between font-mono text-xs font-bold uppercase">
              <span>{cat.title}</span>
              <span className="text-white/60">0{idx + 1}</span>
            </div>
            <div className="p-5 divide-y divide-pitch/20">
              {cat.skills.map((s) => (
                <div key={s.name} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-display font-bold text-sm text-pitch">{s.name}</span>
                    <span className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase border border-pitch ${
                      s.level === 'Internship' ? 'bg-cobalt text-white' : 'bg-blueprint text-pitch'
                    }`}>
                      {s.level}
                    </span>
                  </div>
                  <p className="text-xs text-pitch/75 leading-relaxed">{s.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </PopOut>
      ))}
    </div>
  </section>
);
