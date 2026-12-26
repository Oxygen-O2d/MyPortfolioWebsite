import React from 'react';
import { DiagramProps, IllustrationStep, stepActive, stepDone } from './types';

export const LOCAL_PDF_RAG_STEPS: IllustrationStep[] = [
  { num: '01', label: 'Split', detail: 'PDF pages split into chunk blocks (PyMuPDF4LLM).' },
  { num: '02', label: 'Search', detail: 'Dense (LanceDB) and keyword (SQLite FTS5) run in parallel.' },
  { num: '03', label: 'Merge', detail: 'Results fuse with RRF and rerank on CPU.' },
  { num: '04', label: 'Answer', detail: 'Response appears with inline page citation.' },
  { num: '05', label: 'Highlight', detail: 'Clicking the citation highlights that PDF page.' },
];

export const LocalPdfRagDiagram: React.FC<DiagramProps> = ({ activeStep, isStatic }) => {
  const s = (i: number) => stepActive(activeStep, i, isStatic);
  const d = (i: number) => stepDone(activeStep, i, isStatic);

  const boxClass = (i: number) =>
    `border-2 transition-colors duration-300 flex flex-col items-center justify-center p-1.5 sm:p-2.5 text-center ${
      s(i)
        ? 'bg-cobalt text-white border-pitch'
        : d(i)
          ? 'bg-white text-pitch border-pitch'
          : 'bg-white/85 text-pitch/80 border-pitch/45'
    }`;

  return (
    <div className="w-full h-full bp-grid p-3 sm:p-5 flex items-center justify-center relative select-none">
      {/* Desktop/Tablet 5-Stage Horizontal Flow + Connectors */}
      <div className="w-full max-w-[680px] grid grid-cols-5 gap-1.5 sm:gap-2.5 items-stretch">
        {/* 01 PDF -> Chunks */}
        <div className={boxClass(0)}>
          <svg viewBox="0 0 40 36" className="w-7 h-7 sm:w-9 sm:h-9 mb-1" aria-hidden="true">
            <rect x="4" y="3" width="16" height="22" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="7" y1="9" x2="17" y2="9" stroke="currentColor" strokeWidth="1.5" />
            <line x1="7" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" />
            <rect x="24" y="5" width="12" height="7" fill="currentColor" opacity="0.9" />
            <rect x="24" y="15" width="12" height="7" fill="currentColor" opacity="0.65" />
            <rect x="24" y="25" width="12" height="7" fill="currentColor" opacity="0.4" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">PDF</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Chunks</span>
        </div>

        {/* 02 Dense + Keyword */}
        <div className="flex flex-col gap-1.5">
          <div className={`${boxClass(1)} flex-1 !p-1 sm:!p-1.5`}>
            <span className="font-mono text-xs font-bold leading-none">Lance</span>
            <span className="hidden sm:block font-mono text-xs opacity-90 leading-tight">Dense</span>
          </div>
          <div className={`${boxClass(1)} flex-1 !p-1 sm:!p-1.5`}>
            <span className="font-mono text-xs font-bold leading-none">FTS5</span>
            <span className="hidden sm:block font-mono text-xs opacity-90 leading-tight">Keys</span>
          </div>
        </div>

        {/* 03 RRF Merge */}
        <div className={boxClass(2)}>
          <svg viewBox="0 0 40 34" className="w-7 h-6 sm:w-9 sm:h-8 mb-1" aria-hidden="true">
            <path d="M3 7 H16 L24 17 H37" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M3 27 H16 L24 17" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <polygon points="33,12 39,17 33,22" fill="currentColor" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">RRF</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Merge</span>
        </div>

        {/* 04 Answer + Citation */}
        <div className={boxClass(3)}>
          <svg viewBox="0 0 40 34" className="w-7 h-6 sm:w-9 sm:h-8 mb-1" aria-hidden="true">
            <rect x="3" y="4" width="34" height="26" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="8" y1="12" x2="32" y2="12" stroke="currentColor" strokeWidth="2" />
            <line x1="8" y1="18" x2="22" y2="18" stroke="currentColor" strokeWidth="2" />
            <rect x="24" y="15" width="9" height="6" fill="currentColor" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">[p.4]</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Answer</span>
        </div>

        {/* 05 Highlight Page */}
        <div className={boxClass(4)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-9 sm:h-9 mb-1" aria-hidden="true">
            <rect x="6" y="3" width="24" height="30" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="10" y1="10" x2="26" y2="10" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
            <rect
              x="9"
              y="14"
              width="18"
              height="8"
              fill={s(4) ? '#FFFFFF' : '#1446D6'}
              opacity={s(4) ? 0.95 : 0.8}
            />
            <line x1="10" y1="26" x2="22" y2="26" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Page</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Cited</span>
        </div>
      </div>

      {/* Bottom progress track */}
      <div className="absolute bottom-2.5 left-3 right-3 sm:left-5 sm:right-5 grid grid-cols-5 gap-1.5">
        {LOCAL_PDF_RAG_STEPS.map((item, idx) => (
          <div
            key={item.num}
            className={`h-1.5 transition-colors duration-300 ${
              s(idx) ? 'bg-cobalt' : d(idx) ? 'bg-pitch' : 'bg-pitch/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
