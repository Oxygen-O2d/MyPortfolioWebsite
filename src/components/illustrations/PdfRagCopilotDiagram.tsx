import React from 'react';
import { DiagramProps, IllustrationStep, stepActive, stepDone } from './types';

export const PDF_RAG_COPILOT_STEPS: IllustrationStep[] = [
  { num: '01', label: 'Read', detail: 'PDF is read inside the browser using PDF.js.' },
  { num: '02', label: 'Store', detail: 'Chunks are saved locally in IndexedDB.' },
  { num: '03', label: 'Rank', detail: 'BM25 scores chunks locally for the question.' },
  { num: '04', label: 'Send', detail: 'Only the question + top 4 chunks cross to the LLM provider.' },
  { num: '05', label: 'Stream', detail: 'Answer streams back into the browser side panel.' },
];

export const PdfRagCopilotDiagram: React.FC<DiagramProps> = ({ activeStep, isStatic }) => {
  const s = (i: number) => stepActive(activeStep, i, isStatic);
  const d = (i: number) => stepDone(activeStep, i, isStatic);

  const node = (i: number) =>
    `border-2 transition-colors duration-300 px-1.5 py-2 flex flex-col items-center justify-center text-center ${
      s(i)
        ? 'bg-cobalt text-white border-pitch'
        : d(i)
          ? 'bg-white text-pitch border-pitch'
          : 'bg-white/85 text-pitch/80 border-pitch/45'
    }`;

  return (
    <div className="w-full h-full bp-grid p-3 sm:p-5 flex flex-col justify-center relative select-none">
      <div className="w-full max-w-[700px] mx-auto grid grid-cols-12 gap-2 items-stretch">
        {/* Browser Boundary (left 8 cols) */}
        <div className="col-span-8 border-2 border-pitch bg-white/95 p-2 sm:p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-1 font-mono text-xs font-bold uppercase text-pitch border-b border-pitch/25 pb-1">
            <span>Browser</span>
            <span className="hidden sm:inline text-cobalt">Full PDF stays here</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 flex-1">
            <div className={node(0)}>
              <svg viewBox="0 0 32 28" className="w-6 h-5 sm:w-7 sm:h-6 mb-1" aria-hidden="true">
                <rect x="4" y="2" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="8" y1="9" x2="24" y2="9" stroke="currentColor" strokeWidth="2" />
                <line x1="8" y1="15" x2="24" y2="15" stroke="currentColor" strokeWidth="2" />
                <line x1="8" y1="21" x2="18" y2="21" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="font-mono text-xs font-bold leading-tight">PDF.js</span>
            </div>

            <div className={node(1)}>
              <svg viewBox="0 0 32 28" className="w-6 h-5 sm:w-7 sm:h-6 mb-1" aria-hidden="true">
                <ellipse cx="16" cy="7" rx="11" ry="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M5 7 V21 C5 23 27 23 27 21 V7" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M5 14 C5 16 27 16 27 14" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span className="font-mono text-xs font-bold leading-tight">IDB</span>
            </div>

            <div className={node(2)}>
              <svg viewBox="0 0 32 28" className="w-6 h-5 sm:w-7 sm:h-6 mb-1" aria-hidden="true">
                <rect x="4" y="16" width="6" height="9" fill="currentColor" opacity="0.5" />
                <rect x="13" y="10" width="6" height="15" fill="currentColor" opacity="0.75" />
                <rect x="22" y="4" width="6" height="21" fill="currentColor" />
              </svg>
              <span className="font-mono text-xs font-bold leading-tight">BM25</span>
            </div>
          </div>
        </div>

        {/* Boundary Crossing Indicator + LLM Provider (right 4 cols) */}
        <div className="col-span-4 border-2 border-dashed border-cobalt bg-white/95 p-2 sm:p-3 flex flex-col justify-between gap-2">
          <div className="font-mono text-xs font-bold uppercase text-cobalt border-b border-cobalt/30 pb-1 text-center truncate">
            LLM API
          </div>

          <div className="flex flex-col gap-1.5 flex-1">
            <div className={`${node(3)} flex-1`}>
              <span className="font-mono text-xs font-bold leading-tight">Q + Top 4</span>
              <span className="hidden sm:block font-mono text-xs opacity-90">Chunks only</span>
            </div>
            <div className={`${node(4)} flex-1`}>
              <span className="font-mono text-xs font-bold leading-tight">Stream</span>
              <span className="hidden sm:block font-mono text-xs opacity-90">SSE reply</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom progress track */}
      <div className="absolute bottom-2.5 left-3 right-3 sm:left-5 sm:right-5 grid grid-cols-5 gap-1.5">
        {PDF_RAG_COPILOT_STEPS.map((item, idx) => (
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
