import React from 'react';
import { experienceData } from '../../data/experience';
import { PopOut } from '../../components/motion/PopOut';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-rule"
    >
      {/* Header */}
      <PopOut distance={28} scaleFrom={0.95} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
        <div className="lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-3">
            02 / Experience &amp; Leadership
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[0.98] text-ink tracking-tight">
            Industry, <span className="italic">Leadership</span> &amp; Research
          </h2>
        </div>
        <p className="lg:col-span-5 text-sm sm:text-base text-graphite leading-relaxed lg:text-right">
          Currently building AI pipelines and data transformation workflows at Forestallers, alongside GDG campus leadership.
        </p>
      </PopOut>

      {/* Editorial CV Ledger */}
      <div className="border-t border-rule divide-y divide-rule">
        {experienceData.map((item, idx) => (
          <PopOut
            key={item.id}
            delay={Math.min(idx * 0.08, 0.28)}
            distance={36}
            scaleFrom={0.93}
            tiltIn
          >
            <article className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start hover:bg-sheet/60 px-2 -mx-2 transition-colors">
              {/* Left Meta Column */}
              <div className="lg:col-span-3 space-y-1.5">
                <div className="font-mono text-xs font-semibold text-ink tabular-nums flex items-center gap-2">
                  {item.current && (
                    <span
                      className="inline-block w-2 h-2 rounded-full bg-forest"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.period}</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {item.type} · {item.location}
                </div>
                {item.current && (
                  <div className="inline-block mt-1 font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 border border-forest/40 bg-forest-tint text-forest font-semibold">
                    Current Role
                  </div>
                )}
              </div>

              {/* Right Detail Column */}
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h3 className="font-editorial text-3xl text-ink leading-tight">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-vermilion font-medium">
                    {item.organization}
                  </span>
                </div>

                <ul className="space-y-2 mb-4 max-w-3xl">
                  {item.description.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-graphite leading-relaxed"
                    >
                      <span className="font-mono text-xs text-muted mt-1">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-mono text-[11px] text-muted leading-relaxed">
                  {item.technologies.join(' · ')}
                </p>
              </div>
            </article>
          </PopOut>
        ))}
      </div>
    </section>
  );
};
