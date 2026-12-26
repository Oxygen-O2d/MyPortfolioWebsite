import React from 'react';
import { motion } from 'framer-motion';
import { DiagramProps, IllustrationStep, stepActive, stepDone } from './types';

export const LOCAL_PDF_RAG_STEPS: IllustrationStep[] = [
  { num: '01', label: 'Split', detail: 'PDF pages split into chunk blocks (PyMuPDF4LLM).' },
  { num: '02', label: 'Search', detail: 'Chunks travel into LanceDB (dense) and SQLite FTS5 (keyword).' },
  { num: '03', label: 'Merge', detail: 'Both search lanes merge with RRF and rerank on CPU.' },
  { num: '04', label: 'Answer', detail: 'Response appears with an inline page citation.' },
  { num: '05', label: 'Highlight', detail: 'The cited PDF page highlights the matching passage.' },
];

export const LocalPdfRagDiagram: React.FC<DiagramProps> = ({ activeStep, isStatic }) => {
  const s = (i: number) => stepActive(activeStep, i, isStatic);
  const d = (i: number) => stepDone(activeStep, i, isStatic);

  const boxClass = (i: number) =>
    `relative border-2 transition-colors duration-300 flex flex-col items-center justify-center p-1.5 sm:p-2.5 text-center ${
      s(i)
        ? 'bg-cobalt text-white border-pitch'
        : d(i)
          ? 'bg-white text-pitch border-pitch'
          : 'bg-white/85 text-pitch/80 border-pitch/45'
    }`;

  return (
    <div className="w-full h-full bp-grid px-3 sm:px-5 pt-3 pb-5 flex items-center justify-center relative overflow-hidden select-none">
      <div className="w-full max-w-[680px] relative py-5">
        {/* Blueprint top & bottom rail tracks linking PDF (10%) -> Lanes (30%) -> RRF (50%) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-5 flex items-center"
        >
          <div className="absolute left-[10%] right-[50%] top-2.5 border-t-2 border-dashed border-pitch/45" />
          <div className="absolute left-[10%] top-2.5 bottom-0 border-l-2 border-dashed border-pitch/45" />
          <div className="absolute left-[30%] top-2.5 bottom-0 border-l-2 border-dashed border-pitch/45" />
          <div className="absolute left-[50%] top-2.5 bottom-0 border-l-2 border-dashed border-pitch/45" />
          {!isStatic && activeStep === 1 && (
            <motion.span
              key={`chunk-top-${activeStep}`}
              className="absolute w-3.5 h-2.5 bg-cobalt border border-pitch -translate-x-1/2"
              initial={{ left: '10%', top: '12px', opacity: 0 }}
              animate={{ left: ['10%', '10%', '30%', '30%'], top: ['18px', '5px', '5px', '18px'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.05, times: [0, 0.2, 0.8, 1], ease: [0.22, 1, 0.36, 1] }}
            />
          )}
          {!isStatic && activeStep === 2 && (
            <motion.span
              key={`merge-top-${activeStep}`}
              className="absolute w-3.5 h-2.5 bg-cobalt border border-pitch -translate-x-1/2"
              initial={{ left: '30%', top: '18px', opacity: 0 }}
              animate={{ left: ['30%', '30%', '50%', '50%'], top: ['18px', '5px', '5px', '18px'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.95, times: [0, 0.2, 0.8, 1], ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 flex items-center"
        >
          <div className="absolute left-[10%] right-[50%] bottom-2.5 border-b-2 border-dashed border-pitch/45" />
          <div className="absolute left-[10%] top-0 bottom-2.5 border-l-2 border-dashed border-pitch/45" />
          <div className="absolute left-[30%] top-0 bottom-2.5 border-l-2 border-dashed border-pitch/45" />
          <div className="absolute left-[50%] top-0 bottom-2.5 border-l-2 border-dashed border-pitch/45" />
          {!isStatic && activeStep === 1 && (
            <motion.span
              key={`chunk-bot-${activeStep}`}
              className="absolute w-3.5 h-2.5 bg-pitch border border-white -translate-x-1/2"
              initial={{ left: '10%', bottom: '18px', opacity: 0 }}
              animate={{ left: ['10%', '10%', '30%', '30%'], bottom: ['18px', '5px', '5px', '18px'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.05, delay: 0.12, times: [0, 0.2, 0.8, 1], ease: [0.22, 1, 0.36, 1] }}
            />
          )}
          {!isStatic && activeStep === 2 && (
            <motion.span
              key={`merge-bot-${activeStep}`}
              className="absolute w-3.5 h-2.5 bg-pitch border border-white -translate-x-1/2"
              initial={{ left: '30%', bottom: '18px', opacity: 0 }}
              animate={{ left: ['30%', '30%', '50%', '50%'], bottom: ['18px', '5px', '5px', '18px'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.95, delay: 0.1, times: [0, 0.2, 0.8, 1], ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </div>

        {/* 5-Stage Horizontal Schematic */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5 items-stretch">
          {/* 01 PDF splits into moving chunks */}
          <div className={boxClass(0)}>
            <svg viewBox="0 0 42 36" className="w-8 h-7 sm:w-10 sm:h-8 mb-1" aria-hidden="true">
              <rect x="3" y="3" width="15" height="26" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="6" y1="9" x2="15" y2="9" stroke="currentColor" strokeWidth="1.5" />
              <line x1="6" y1="15" x2="15" y2="15" stroke="currentColor" strokeWidth="1.5" />
              <line x1="6" y1="21" x2="13" y2="21" stroke="currentColor" strokeWidth="1.5" />
              {[0, 1, 2].map((k) => (
                <motion.rect
                  key={`${k}-${activeStep === 0 ? 'a' : 'b'}`}
                  x="23"
                  y={4 + k * 9.5}
                  width="13"
                  height="6.5"
                  fill="currentColor"
                  initial={isStatic ? false : { x: activeStep === 0 ? -10 : 0, opacity: activeStep === 0 ? 0.3 : 0.85 }}
                  animate={{ x: s(0) ? 2 : 0, opacity: s(0) ? 1 : 0.75 }}
                  transition={{ duration: 0.45, delay: k * 0.14, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}
            </svg>
            <span className="font-mono text-xs font-bold leading-tight">PDF</span>
            <span className="hidden sm:block font-mono text-xs opacity-90">Chunks</span>
          </div>

          {/* 02 Two parallel search lanes */}
          <div className="flex flex-col gap-1.5">
            <motion.div
              className={`${boxClass(1)} flex-1 !p-1 sm:!p-1.5`}
              animate={!isStatic && activeStep === 1 ? { x: [0, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <span className="font-mono text-xs font-bold leading-none">Lance</span>
              <span className="hidden sm:block font-mono text-xs opacity-90 leading-tight">Dense</span>
            </motion.div>
            <motion.div
              className={`${boxClass(1)} flex-1 !p-1 sm:!p-1.5`}
              animate={!isStatic && activeStep === 1 ? { x: [0, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.5, delay: 0.52 }}
            >
              <span className="font-mono text-xs font-bold leading-none">FTS5</span>
              <span className="hidden sm:block font-mono text-xs opacity-90 leading-tight">Keys</span>
            </motion.div>
          </div>

          {/* 03 Merge */}
          <motion.div
            className={boxClass(2)}
            animate={!isStatic && activeStep === 2 ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={{ duration: 0.55, delay: 0.45 }}
          >
            <svg viewBox="0 0 40 34" className="w-7 h-6 sm:w-9 sm:h-8 mb-1" aria-hidden="true">
              <path d="M3 7 H16 L24 17 H37" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M3 27 H16 L24 17" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <polygon points="33,12 39,17 33,22" fill="currentColor" />
            </svg>
            <span className="font-mono text-xs font-bold leading-tight">RRF</span>
            <span className="hidden sm:block font-mono text-xs opacity-90">Merge</span>
          </motion.div>

          {/* 04 Answer + Citation badge */}
          <motion.div
            className={boxClass(3)}
            animate={!isStatic && activeStep === 3 ? { y: [4, -2, 0] } : { y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <svg viewBox="0 0 40 34" className="w-7 h-6 sm:w-9 sm:h-8 mb-1" aria-hidden="true">
              <rect x="3" y="4" width="34" height="26" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="8" y1="12" x2="32" y2="12" stroke="currentColor" strokeWidth="2" />
              <line x1="8" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2" />
              <motion.rect
                x="24"
                y="15"
                width="9"
                height="6"
                fill="currentColor"
                initial={false}
                animate={!isStatic && activeStep === 3 ? { scale: [0.5, 1.25, 1] } : { scale: 1 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                style={{ transformOrigin: '28.5px 18px' }}
              />
            </svg>
            <span className="font-mono text-xs font-bold leading-tight">[p.4]</span>
            <span className="hidden sm:block font-mono text-xs opacity-90">Answer</span>
          </motion.div>

          {/* 05 Highlight sweep on cited page */}
          <div className={boxClass(4)}>
            <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-9 sm:h-9 mb-1" aria-hidden="true">
              <rect x="6" y="3" width="24" height="30" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="10" y1="10" x2="26" y2="10" stroke="currentColor" strokeWidth="1.5" opacity="0.55" />
              <motion.rect
                key={`hl-${activeStep === 4 ? 'on' : 'off'}`}
                x="9"
                y="14"
                width="18"
                height="8"
                fill={s(4) ? '#FFFFFF' : '#1446D6'}
                initial={isStatic ? false : { scaleX: activeStep === 4 ? 0 : 1 }}
                animate={{ scaleX: s(4) || d(4) ? 1 : 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '9px 18px' }}
              />
              <line x1="10" y1="26" x2="22" y2="26" stroke="currentColor" strokeWidth="1.5" opacity="0.55" />
            </svg>
            <span className="font-mono text-xs font-bold leading-tight">Page</span>
            <span className="hidden sm:block font-mono text-xs opacity-90">Cited</span>
          </div>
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
