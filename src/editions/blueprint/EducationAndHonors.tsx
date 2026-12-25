import React from 'react';
import { educationData } from '../../data/education';
import { awardsData } from '../../data/awards';

export const EducationAndHonors: React.FC = () => (
  <section id="education" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
    <div className="mb-8">
      <span className="inline-block px-2.5 py-1 bg-pitch text-white font-mono text-[11px] font-bold uppercase mb-3">
        SECTION 03 // CREDENTIALS
      </span>
      <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
        Education &amp; <span className="text-cobalt">Honors</span>
      </h2>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Bold Poster Score Block + Education */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-cobalt text-white border-2 border-pitch bp-shadow p-6">
          <div className="font-mono text-[11px] font-bold uppercase tracking-widest mb-2">
            B.E. COMPUTER SCIENCE · 2023–PRESENT
          </div>
          <div className="font-display font-bold text-7xl leading-none tabular-nums mb-2">
            9.48
          </div>
          <div className="font-mono text-sm font-bold uppercase">
            CGPA · Institute Rank 3 · Dept Rank 2
          </div>
          <div className="text-sm text-white/90 mt-3">
            C.K. Pithawala College of Engineering &amp; Technology, Surat
          </div>
        </div>

        <div className="bg-white border-2 border-pitch bp-shadow-sm divide-y-2 divide-pitch">
          {educationData.slice(1).map((e, idx) => (
            <div key={idx} className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-display font-bold text-base text-pitch">{e.degree}</div>
                <div className="font-mono text-xs text-pitch/70">{e.institute} · {e.period}</div>
              </div>
              <span className="font-display font-bold text-2xl text-cobalt tabular-nums">{e.score}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Honors Grid */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {awardsData.map((a, idx) => (
          <div key={idx} className="bg-white border-2 border-pitch bp-shadow-sm p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10px] font-bold uppercase text-cobalt">
                  {a.organization}
                </span>
                {a.metric && (
                  <span className="px-2 py-0.5 bg-pitch text-white font-mono text-[10px] font-bold">
                    {a.metric}
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-lg uppercase text-pitch leading-snug mb-2">
                {a.title}
              </h3>
              <p className="text-xs font-semibold text-pitch/90 mb-2">{a.achievement}</p>
              <p className="text-xs text-pitch/75 leading-relaxed">{a.details[0]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
