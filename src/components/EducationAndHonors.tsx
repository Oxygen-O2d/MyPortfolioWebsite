import React from 'react';
import { educationData } from '../data/education';
import { awardsData } from '../data/awards';
import { PopOut } from './motion/PopOut';

export const EducationAndHonors: React.FC = () => (
  <section id="education" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
    <PopOut distance={24} scaleFrom={0.96} className="mb-8">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-2">
        03 · Education &amp; Honors
      </p>
      <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
        Education &amp; <span className="text-cobalt">Achievements</span>
      </h2>
    </PopOut>

    {/* Flatter 1px-bordered layout */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <PopOut distance={28} scaleFrom={0.96}>
          <div className="bg-white border border-pitch/35 p-6 border-l-4 border-l-cobalt">
            <div className="font-mono text-xs font-bold uppercase text-cobalt mb-2">
              {educationData[0].degree} · {educationData[0].period}
            </div>
            <div className="font-display font-bold text-5xl sm:text-6xl leading-none text-pitch tabular-nums mb-2">
              {educationData[0].score}
            </div>
            {educationData[0].rank && (
              <div className="font-mono text-xs font-bold uppercase text-pitch mb-3">
                {educationData[0].rank}
              </div>
            )}
            <p className="text-sm font-semibold text-pitch">
              {educationData[0].institute}, {educationData[0].location}
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-pitch/85 leading-relaxed">
              {educationData[0].highlights.map((h, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-cobalt font-bold shrink-0" aria-hidden="true">–</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </PopOut>

        <PopOut delay={0.08} distance={24} scaleFrom={0.97}>
          <div className="bg-white border border-pitch/30 divide-y divide-pitch/20">
            {educationData.slice(1).map((e, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-display font-bold text-base text-pitch">{e.degree}</div>
                  <div className="text-sm text-pitch/80">
                    {e.institute} · {e.period}
                  </div>
                </div>
                <span className="font-display font-bold text-2xl text-cobalt tabular-nums shrink-0">
                  {e.score}
                </span>
              </div>
            ))}
          </div>
        </PopOut>
      </div>

      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {awardsData.map((a, idx) => (
          <PopOut
            key={a.title}
            delay={Math.min(idx * 0.06, 0.22)}
            distance={24}
            scaleFrom={0.96}
            className="h-full"
          >
            <div className="bg-white border border-pitch/30 p-5 h-full flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs font-bold uppercase text-cobalt">
                  {a.organization}
                </span>
                {a.metric && (
                  <span className="font-mono text-xs font-bold text-pitch tabular-nums">
                    {a.metric}
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-lg text-pitch leading-snug mb-1.5">
                {a.title}
              </h3>
              <p className="text-sm font-semibold text-pitch/90 mb-1.5">{a.achievement}</p>
              <p className="text-sm text-pitch/80 leading-relaxed">{a.details[0]}</p>
            </div>
          </PopOut>
        ))}
      </div>
    </div>
  </section>
);
