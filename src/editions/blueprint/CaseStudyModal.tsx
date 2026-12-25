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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;
  const { caseStudy } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-pitch/75 animate-backdrop-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-blueprint border-2 border-pitch bp-shadow-cobalt overflow-hidden animate-bp-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Solid Cobalt Spec Header */}
        <div className="px-6 py-4 bg-cobalt text-white border-b-2 border-pitch flex items-center justify-between gap-4">
          <div className="font-mono text-xs font-bold uppercase tracking-wider">
            SPEC DOC // {project.index} — {project.category}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-1 bg-white text-pitch border-2 border-pitch font-mono text-xs font-bold uppercase hover:bg-pitch hover:text-white transition-colors"
            aria-label="Close spec sheet"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          <div className="bg-white border-2 border-pitch p-6">
            <h2 id="bp-modal-title" className="font-display font-bold text-3xl sm:text-4xl uppercase text-pitch mb-2">
              {project.title}
            </h2>
            <p className="font-mono text-xs font-bold text-cobalt mb-4">{project.shortTagline}</p>
            <div className="flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 bg-pitch text-white border-2 border-pitch font-mono text-xs font-bold uppercase hover:bg-cobalt">
                  <span>Source Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3 py-2 border-2 border-pitch bg-blueprint font-mono text-xs font-bold text-pitch">
                  <Laptop className="w-3.5 h-3.5 text-cobalt" />
                  <span>{caseStudy.liveProof.statusNote || 'Local-First Desktop App'}</span>
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 border-2 border-pitch divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-pitch bg-white">
            {caseStudy.measurableOutcomes.map((m, idx) => (
              <div key={idx} className="p-4">
                <div className="font-display text-2xl font-bold text-cobalt tabular-nums">{m.value}</div>
                <div className="font-mono text-[10px] font-bold uppercase text-pitch mt-0.5">{m.label}</div>
                {m.subtext && <div className="text-[11px] text-pitch/70 mt-0.5">{m.subtext}</div>}
              </div>
            ))}
          </div>

          <div className="bg-white border-2 border-pitch p-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-2">
              SEC 01 // Problem Statement
            </h3>
            <p className="text-sm sm:text-base text-pitch/85 leading-relaxed">{caseStudy.problemStatement}</p>
          </div>

          <ArchitectureFlow steps={caseStudy.systemArchitecture.flow} title="SEC 02 // Pipeline Data Flow" />

          {caseStudy.featureGroups && (
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-3">
                SEC 03 // Core Modules
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {caseStudy.featureGroups.map((g) => (
                  <div key={g.group} className="bg-white border-2 border-pitch p-5">
                    <h4 className="font-display font-bold text-lg uppercase text-pitch pb-2 mb-3 border-b-2 border-pitch">
                      {g.group}
                    </h4>
                    <ul className="space-y-2.5 text-sm">
                      {g.items.map((item) => (
                        <li key={item.name}>
                          <strong className="text-pitch">{item.name}:</strong>{' '}
                          <span className="text-pitch/80">{item.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {caseStudy.stackLayers && (
            <div className="bg-white border-2 border-pitch overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-pitch text-white font-mono text-[11px] uppercase">
                    <th className="py-3 px-4 border-r border-white/20 w-44">Layer</th>
                    <th className="py-3 px-4">Technologies</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-pitch text-xs">
                  {caseStudy.stackLayers.map((row) => (
                    <tr key={row.layer} className="odd:bg-blueprint/30">
                      <td className="py-3 px-4 font-bold text-pitch border-r-2 border-pitch align-top whitespace-nowrap">{row.layer}</td>
                      <td className="py-3 px-4 font-mono text-pitch/85 leading-relaxed">{row.technologies}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-3">
              Engineering Trade-Offs
            </h3>
            <div className="space-y-3">
              {caseStudy.technicalTradeoffs.map((t, idx) => (
                <div key={idx} className="bg-white border-2 border-pitch p-5">
                  <div className="font-display font-bold text-base text-pitch mb-2">{t.decision}</div>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div className="p-3 bg-blueprint border border-pitch">
                      <span className="block font-mono text-[10px] font-bold uppercase text-pitch/70 mb-1">Rationale</span>
                      {t.rationale}
                    </div>
                    <div className="p-3 bg-cobalt/10 border border-cobalt">
                      <span className="block font-mono text-[10px] font-bold uppercase text-cobalt mb-1">Impact</span>
                      {t.impact}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border-2 border-pitch p-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-3">
              Challenges Solved
            </h3>
            <ul className="space-y-2 text-sm text-pitch/85">
              {caseStudy.bottlenecksSolved.map((b, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-mono font-bold text-cobalt">[✓]</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
