import React from 'react';
import { experienceData } from '../../data/experience';
import { PopOut } from '../../components/motion/PopOut';

export const ExperienceSection: React.FC = () => (
  <section id="experience" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
    <PopOut distance={28} scaleFrom={0.94} className="mb-8">
      <span className="inline-block px-2.5 py-1 bg-pitch text-white font-mono text-[11px] font-bold uppercase mb-3">
        SECTION 02 // WORK &amp; LEADERSHIP
      </span>
      <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
        Experience <span className="text-cobalt">Record</span>
      </h2>
    </PopOut>

    <div className="space-y-5">
      {experienceData.map((item, idx) => (
        <PopOut
          key={item.id}
          delay={Math.min(idx * 0.09, 0.3)}
          distance={44}
          scaleFrom={0.91}
          tiltIn
        >
          <article className="bg-white border-2 border-pitch bp-shadow hover:-translate-y-0.5 transition-transform">
            <div className={`px-6 py-3 border-b-2 border-pitch flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase ${
              item.current ? 'bg-cobalt text-white' : 'bg-pitch text-white'
            }`}>
              <span>{item.organization} {item.current ? '// ACTIVE ROLE' : ''}</span>
              <span className="tabular-nums">{item.period} · {item.location}</span>
            </div>
            <div className="p-6">
              <h3 className="font-display font-bold text-2xl uppercase text-pitch mb-3">
                {item.role}
              </h3>
              <ul className="space-y-2 mb-4 max-w-3xl">
                {item.description.map((d, bIdx) => (
                  <li key={bIdx} className="text-sm text-pitch/85 leading-relaxed flex gap-2.5">
                    <span className="font-mono font-bold text-cobalt">→</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {item.technologies.map((t) => (
                  <span key={t} className="px-2 py-0.5 border border-pitch bg-blueprint font-mono text-[10px] font-bold uppercase text-pitch">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </PopOut>
      ))}
    </div>
  </section>
);
