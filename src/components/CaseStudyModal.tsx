import React, { useEffect, useRef } from 'react';
import { Project } from '../types';
import { X, ArrowUpRight, Laptop } from 'lucide-react';
import { ArchitectureFlow } from './ArchitectureFlow';
import { ProjectMedia } from './ProjectMedia';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  returnFocusRef,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the close button on open
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      // Restore focus to the element that opened the modal
      requestAnimationFrame(() => {
        returnFocusRef?.current?.focus?.();
      });
    };
  }, [project, onClose, returnFocusRef]);

  if (!project) return null;
  const { caseStudy } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-pitch/75 animate-backdrop-in"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-blueprint border-2 border-pitch bp-shadow-cobalt overflow-hidden animate-bp-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-cobalt text-white border-b-2 border-pitch flex items-center justify-between gap-4">
          <div className="font-mono text-xs font-bold uppercase tracking-wider">
            Case study {project.index} · {project.category}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-pitch border-2 border-pitch font-mono text-xs font-bold uppercase hover:bg-pitch hover:text-white transition-colors"
            aria-label="Close project case study"
          >
            <span>Close</span>
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Title & links */}
          <div className="bg-white border-2 border-pitch p-6">
            <h2
              id="project-modal-title"
              className="font-display font-bold text-3xl sm:text-4xl uppercase text-pitch mb-2"
            >
              {project.title}
            </h2>
            <p className="font-mono text-xs font-bold text-cobalt mb-4">
              {project.shortTagline}
            </p>
            <div className="flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-pitch text-white border-2 border-pitch font-mono text-xs font-bold uppercase hover:bg-cobalt transition-colors"
                >
                  <span>Source code</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-2 border-2 border-pitch bg-blueprint font-mono text-xs font-bold text-pitch">
                  <Laptop className="w-4 h-4 text-cobalt shrink-0" aria-hidden="true" />
                  <span>{caseStudy.liveProof.statusNote || 'Local desktop app'}</span>
                </span>
              )}
            </div>
          </div>

          {/* Demo media inside modal if available */}
          <div className="border-2 border-pitch bg-white overflow-hidden [&>figure]:border-b-0">
            <ProjectMedia projectId={project.id} description={project.demoDescription} />
          </div>

          {/* Key outcomes */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 border-2 border-pitch divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-pitch bg-white">
            {caseStudy.measurableOutcomes.map((m, idx) => (
              <div key={idx} className="p-4">
                <dd className="font-display text-2xl font-bold text-cobalt tabular-nums">
                  {m.value}
                </dd>
                <dt className="font-mono text-xs font-bold uppercase text-pitch mt-0.5">
                  {m.label}
                </dt>
                {m.subtext && (
                  <div className="text-sm text-pitch/80 mt-0.5">{m.subtext}</div>
                )}
              </div>
            ))}
          </dl>

          {/* Problem */}
          <section className="bg-white border-2 border-pitch p-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-2">
              01 · Problem
            </h3>
            <p className="text-sm sm:text-base text-pitch leading-relaxed">
              {caseStudy.problemStatement}
            </p>
          </section>

          {/* Flow */}
          <ArchitectureFlow
            steps={caseStudy.systemArchitecture.flow}
            title="02 · System flow"
          />

          {/* Core modules */}
          {caseStudy.featureGroups && (
            <section>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-3">
                03 · Core features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {caseStudy.featureGroups.map((g) => (
                  <div key={g.group} className="bg-white border border-pitch/40 p-5">
                    <h4 className="font-display font-bold text-lg text-pitch pb-2 mb-3 border-b border-pitch/25">
                      {g.group}
                    </h4>
                    <ul className="space-y-2.5 text-sm leading-relaxed">
                      {g.items.map((item) => (
                        <li key={item.name}>
                          <strong className="text-pitch">{item.name}:</strong>{' '}
                          <span className="text-pitch/85">{item.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Stack matrix */}
          {caseStudy.stackLayers && (
            <section className="bg-white border-2 border-pitch overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-pitch text-white font-mono text-xs uppercase">
                    <th className="py-3 px-4 border-r border-white/25 w-44">Layer</th>
                    <th className="py-3 px-4">Technologies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-pitch/25 text-sm">
                  {caseStudy.stackLayers.map((row) => (
                    <tr key={row.layer} className="odd:bg-blueprint/35">
                      <td className="py-3 px-4 font-bold text-pitch border-r border-pitch/25 align-top whitespace-nowrap">
                        {row.layer}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs sm:text-sm text-pitch/90 leading-relaxed">
                        {row.technologies}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* Trade-offs */}
          <section>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-3">
              Key trade-offs
            </h3>
            <div className="space-y-3">
              {caseStudy.technicalTradeoffs.map((t, idx) => (
                <div key={idx} className="bg-white border border-pitch/40 p-5">
                  <div className="font-display font-bold text-base text-pitch mb-2">
                    {t.decision}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm leading-relaxed">
                    <div className="p-3 bg-blueprint border border-pitch/30">
                      <span className="block font-mono text-xs font-bold uppercase text-pitch/80 mb-1">
                        Rationale
                      </span>
                      {t.rationale}
                    </div>
                    <div className="p-3 bg-cobalt/10 border border-cobalt/60">
                      <span className="block font-mono text-xs font-bold uppercase text-cobalt mb-1">
                        Result
                      </span>
                      {t.impact}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Challenges */}
          <section className="bg-white border border-pitch/40 p-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-3">
              Challenges solved
            </h3>
            <ul className="space-y-2 text-sm text-pitch leading-relaxed">
              {caseStudy.bottlenecksSolved.map((b, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-mono font-bold text-cobalt shrink-0">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};
