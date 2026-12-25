import React, { useEffect } from 'react';
import { Project } from '../../types';
import { X, ArrowUpRight, Laptop } from 'lucide-react';
import { ArchitectureFlow } from './ArchitectureFlow';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;
  let sectionNum = 1;
  const nextSection = () => String(sectionNum++).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex justify-end bg-ink/55 backdrop-blur-[2px] animate-backdrop-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-full overflow-y-auto bg-paper border-l border-rule animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Dossier Header */}
        <div className="sticky top-0 z-20 bg-paper border-b border-rule px-6 sm:px-10 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span className="text-vermilion font-semibold">Case Study {project.index}</span>
            <span>/</span>
            <span className="hidden sm:inline">{project.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-rule hover:border-ink text-xs font-mono uppercase tracking-[0.08em] text-ink transition-colors"
            aria-label="Close case study drawer"
          >
            <span>Close</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-10 py-8 sm:py-10">
          {/* Title Block */}
          <div className="pb-8 border-b border-rule">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-3">
              {project.platform} · {project.year}
            </div>
            <h2
              id="case-study-title"
              className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[0.98] text-ink tracking-tight mb-3"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-graphite leading-relaxed max-w-2xl mb-6">
              {project.shortTagline}
            </p>

            {/* Proof Links */}
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink text-paper hover:bg-vermilion text-xs font-mono uppercase tracking-[0.08em] transition-colors"
                >
                  <span>Source Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-2 border border-rule bg-sheet text-xs font-mono text-graphite">
                  <Laptop className="w-3.5 h-3.5 text-vermilion" />
                  <span>{caseStudy.liveProof.statusNote || 'Local-First Desktop Build'}</span>
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-ink text-ink hover:bg-ink hover:text-paper text-xs font-mono uppercase tracking-[0.08em] transition-colors"
                >
                  <span>Live / Quick Start</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Specification Ledger */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 border-b border-rule divide-y sm:divide-y-0 sm:divide-x divide-rule -mx-6 sm:-mx-10 px-6 sm:px-10 bg-sheet">
            {caseStudy.measurableOutcomes.map((metric, idx) => (
              <div key={idx} className="py-5 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  {metric.label}
                </dt>
                <dd className="font-editorial text-3xl text-ink leading-tight mt-1 tabular-nums">
                  {metric.value}
                </dd>
                {metric.subtext && (
                  <div className="text-[11px] text-muted mt-0.5 leading-snug">
                    {metric.subtext}
                  </div>
                )}
              </div>
            ))}
          </dl>

          {/* 01 / Problem Statement */}
          <section className="py-9 border-b border-rule">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-3">
              {nextSection()} / Problem Statement
            </h3>
            <p className="text-[15px] sm:text-base text-ink/90 leading-[1.7] max-w-3xl">
              {caseStudy.problemStatement}
            </p>
          </section>

          {/* 02 / System Architecture & Pipeline */}
          <section className="py-9 border-b border-rule">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-3">
              {nextSection()} / System Design &amp; Data Flow
            </h3>
            <p className="text-[15px] text-graphite leading-relaxed max-w-3xl mb-4">
              {caseStudy.systemArchitecture.overview}
            </p>
            <ArchitectureFlow
              steps={caseStudy.systemArchitecture.flow}
              title="Pipeline Stages"
            />
          </section>

          {/* Optional Feature Pillars (e.g. LocalPDFRAG) */}
          {caseStudy.featureGroups && caseStudy.featureGroups.length > 0 && (
            <section className="py-9 border-b border-rule">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-5">
                {nextSection()} / Core Capabilities &amp; Modules
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {caseStudy.featureGroups.map((group) => (
                  <div key={group.group} className="border border-rule bg-sheet p-5">
                    <h4 className="font-editorial text-2xl text-ink pb-3 mb-3 border-b border-rule">
                      {group.group}
                    </h4>
                    <ul className="space-y-3">
                      {group.items.map((item) => (
                        <li key={item.name} className="text-sm leading-relaxed">
                          <span className="font-semibold text-ink">{item.name}:</span>{' '}
                          <span className="text-graphite">{item.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Optional Layered Tech Stack Table */}
          {caseStudy.stackLayers && caseStudy.stackLayers.length > 0 && (
            <section className="py-9 border-b border-rule">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-4">
                {nextSection()} / Architecture Stack Matrix
              </h3>
              <div className="border border-rule bg-sheet overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-rule bg-linen/60">
                      <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted w-44">
                        Layer
                      </th>
                      <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        Technologies
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule text-sm">
                    {caseStudy.stackLayers.map((row) => (
                      <tr key={row.layer}>
                        <td className="py-3.5 px-4 font-semibold text-ink align-top whitespace-nowrap">
                          {row.layer}
                        </td>
                        <td className="py-3.5 px-4 text-graphite font-mono text-xs leading-relaxed">
                          {row.technologies}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Technical Trade-Offs Table */}
          <section className="py-9 border-b border-rule">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-4">
              {nextSection()} / Technical Trade-Offs &amp; Decisions
            </h3>
            <div className="border border-rule bg-sheet divide-y divide-rule">
              {caseStudy.technicalTradeoffs.map((tradeoff, idx) => (
                <div key={idx} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-4 font-semibold text-sm text-ink leading-snug">
                    {tradeoff.decision}
                  </div>
                  <div className="md:col-span-4 text-sm text-graphite leading-relaxed">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-muted mb-1">
                      Rationale
                    </span>
                    {tradeoff.rationale}
                  </div>
                  <div className="md:col-span-4 text-sm text-ink leading-relaxed">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-forest mb-1">
                      Impact
                    </span>
                    {tradeoff.impact}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Engineering Challenges / Bottlenecks */}
          <section className="py-9 border-b border-rule">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-4">
              {nextSection()} / Engineering Challenges Solved
            </h3>
            <ul className="space-y-2.5">
              {caseStudy.bottlenecksSolved.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-ink/90 leading-relaxed"
                >
                  <span className="font-mono text-xs text-vermilion mt-0.5 tabular-nums">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack Colophon */}
          <div className="pt-8">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-2.5">
              Tools &amp; Libraries
            </div>
            <p className="font-mono text-xs text-graphite leading-loose">
              {project.techStack.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
