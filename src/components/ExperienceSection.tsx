import React from 'react';
import { experienceData } from '../data/experience';
import { PopOut } from './motion/PopOut';

export const ExperienceSection: React.FC = () => (
  <section id="experience" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
    <PopOut distance={24} scaleFrom={0.96} className="mb-8">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-2">
        02 · Experience
      </p>
      <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
        Work &amp; <span className="text-cobalt">Leadership</span>
      </h2>
    </PopOut>

    {/* Flatter 1px-bordered list for clear hierarchy under Hero & Projects */}
    <div className="bg-white border border-pitch/30 divide-y divide-pitch/20">
      {experienceData.map((item, idx) => (
        <PopOut
          key={item.id}
          delay={Math.min(idx * 0.06, 0.22)}
          distance={26}
          scaleFrom={0.97}
        >
          <article className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start">
            <div className="lg:col-span-3 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-pitch tabular-nums">
                  {item.period}
                </span>
                {item.current && (
                  <span className="px-2 py-0.5 bg-cobalt text-white font-mono text-xs font-bold uppercase">
                    Current
                  </span>
                )}
              </div>
              <p className="font-mono text-xs text-pitch/75">{item.location}</p>
            </div>

            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-pitch">
                  {item.role}
                </h3>
                <span className="font-mono text-xs font-bold uppercase text-cobalt">
                  {item.organization}
                </span>
              </div>

              <ul className="space-y-1.5 mb-3 max-w-3xl">
                {item.description.map((d, bIdx) => (
                  <li
                    key={bIdx}
                    className="text-sm sm:text-base text-pitch/85 leading-relaxed flex gap-2.5"
                  >
                    <span className="font-mono font-bold text-cobalt shrink-0" aria-hidden="true">
                      –
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <p className="font-mono text-xs text-pitch/75 leading-relaxed">
                {item.technologies.join(' · ')}
              </p>
            </div>
          </article>
        </PopOut>
      ))}
    </div>
  </section>
);
