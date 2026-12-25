import React from 'react';
import { educationData } from '../../data/education';
import { awardsData } from '../../data/awards';
import { PopOut } from '../../components/motion/PopOut';

export const EducationAndHonors: React.FC = () => {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-rule"
    >
      {/* Header */}
      <PopOut distance={28} scaleFrom={0.95} className="mb-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-3">
          03 / Credentials
        </div>
        <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[0.98] text-ink tracking-tight">
          Education, <span className="italic">Honors</span> &amp; Certifications
        </h2>
      </PopOut>

      {/* 2-Column Split with Center Hairline Rule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-rule">
        {/* Left: Academic Ledger */}
        <div className="lg:col-span-6 lg:pr-10 py-8 lg:border-r border-rule">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted font-semibold mb-6">
            Academic Background
          </h3>

          <div className="divide-y divide-rule">
            {educationData.map((edu, idx) => (
              <PopOut key={idx} delay={idx * 0.08} distance={30} scaleFrom={0.94} className="py-6 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted tabular-nums">
                    {edu.period}
                  </span>
                  <span className="font-editorial text-2xl sm:text-3xl text-ink tabular-nums">
                    {edu.score}
                  </span>
                </div>

                <h4 className="font-editorial text-2xl text-ink leading-snug">
                  {edu.degree} — <span className="italic">{edu.field}</span>
                </h4>
                <div className="text-sm font-medium text-graphite mt-0.5">
                  {edu.institute}, {edu.location}
                </div>

                {edu.rank && (
                  <div className="inline-block mt-2.5 px-2 py-0.5 border border-vermilion/40 bg-vermilion-tint text-vermilion font-mono text-[10px] uppercase tracking-[0.1em] font-semibold">
                    {edu.rank}
                  </div>
                )}

                <ul className="space-y-1.5 mt-3">
                  {edu.highlights.map((highlight, hIdx) => (
                    <li
                      key={hIdx}
                      className="flex items-start gap-2.5 text-sm text-graphite leading-relaxed"
                    >
                      <span className="font-mono text-xs text-muted mt-0.5">—</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </PopOut>
            ))}
          </div>
        </div>

        {/* Right: Honors & Certifications */}
        <div className="lg:col-span-6 lg:pl-10 py-8 border-t lg:border-t-0 border-rule">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted font-semibold mb-6">
            Awards, Hackathons &amp; Certifications
          </h3>

          <div className="divide-y divide-rule">
            {awardsData.map((award, idx) => (
              <PopOut key={idx} delay={idx * 0.08} distance={30} scaleFrom={0.94} className="py-6 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    {award.organization}
                  </span>
                  {award.metric && (
                    <span className="font-mono text-[11px] font-semibold text-vermilion tabular-nums">
                      {award.metric}
                    </span>
                  )}
                </div>

                <h4 className="font-editorial text-2xl text-ink leading-snug">
                  {award.title}
                </h4>
                <div className="text-sm font-medium text-ink/85 mt-1 mb-2.5">
                  {award.achievement}
                </div>

                <ul className="space-y-1.5">
                  {award.details.map((detail, dIdx) => (
                    <li
                      key={dIdx}
                      className="flex items-start gap-2.5 text-sm text-graphite leading-relaxed"
                    >
                      <span className="font-mono text-xs text-muted mt-0.5">—</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </PopOut>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
