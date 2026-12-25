import React from 'react';
import { skillCategories } from '../../data/skills';
import { PopOut } from '../../components/motion/PopOut';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-rule"
    >
      {/* Header */}
      <PopOut distance={28} scaleFrom={0.95} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
        <div className="lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-3">
            04 / Technical Index
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[0.98] text-ink tracking-tight">
            Capabilities &amp; <span className="italic">Stack</span>
          </h2>
        </div>
        <p className="lg:col-span-5 text-sm sm:text-base text-graphite leading-relaxed lg:text-right">
          Structured from daily engineering practice across data transformation, AI pipelines, local retrieval, and systems programming.
        </p>
      </PopOut>

      {/* Swiss Tabular Matrix */}
      <div className="border-t border-rule divide-y divide-rule">
        {skillCategories.map((category, idx) => (
          <PopOut
            key={category.id}
            delay={Math.min(idx * 0.08, 0.25)}
            distance={36}
            scaleFrom={0.93}
            className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
          >
            {/* Left Category Label */}
            <div className="lg:col-span-4">
              <div className="font-mono text-[10px] text-vermilion font-semibold tracking-[0.12em] uppercase mb-1.5 tabular-nums">
                0{idx + 1}
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-ink leading-tight mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {category.description}
              </p>
            </div>

            {/* Right Clean Rows */}
            <div className="lg:col-span-8 divide-y divide-rule border-t lg:border-t-0 border-rule">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="py-3.5 first:lg:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline hover:bg-sheet/70 px-2 -mx-2 transition-colors"
                >
                  <div className="sm:col-span-5 flex items-baseline justify-between sm:justify-start gap-2">
                    <span className="text-sm font-semibold text-ink">
                      {skill.name}
                    </span>
                  </div>
                  <div className="sm:col-span-5 text-sm text-graphite leading-relaxed">
                    {skill.focus}
                  </div>
                  <div className="sm:col-span-2 sm:text-right">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                        skill.level === 'Internship'
                          ? 'text-forest font-semibold'
                          : 'text-muted'
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </PopOut>
        ))}
      </div>
    </section>
  );
};
