import React from 'react';
import { motion } from 'framer-motion';
import { DiagramProps, IllustrationStep, stepActive, stepDone } from './types';

export const TRANSCRIPT_SECURE_STEPS: IllustrationStep[] = [
  { num: '01', label: 'Encrypt', detail: 'Transcript locks with AES-256-GCM encryption.' },
  { num: '02', label: 'Wrap key', detail: 'Session key slides into the RSA / ECC envelope.' },
  { num: '03', label: 'Integrity', detail: 'HMAC-SHA256 verifies the payload is intact.' },
  { num: '04', label: 'Sign', detail: 'Digital signature authenticates the sender.' },
  { num: '05', label: 'Rejected', detail: 'A changed copy fails verification and is rejected.' },
];

export const TranscriptSecureDiagram: React.FC<DiagramProps> = ({ activeStep, isStatic }) => {
  const s = (i: number) => stepActive(activeStep, i, isStatic);
  const d = (i: number) => stepDone(activeStep, i, isStatic);

  const box = (i: number, danger = false) =>
    `relative border-2 transition-colors duration-300 p-1.5 sm:p-2.5 flex flex-col items-center justify-center text-center ${
      s(i)
        ? danger
          ? 'bg-pitch text-white border-pitch'
          : 'bg-cobalt text-white border-pitch'
        : d(i)
          ? 'bg-white text-pitch border-pitch'
          : 'bg-white/85 text-pitch/80 border-pitch/45'
    }`;

  return (
    <div className="w-full h-full bp-grid p-3 sm:p-5 flex items-center justify-center relative overflow-hidden select-none">
      <div className="w-full max-w-[680px] grid grid-cols-5 gap-1.5 sm:gap-2.5 items-stretch">
        {/* 01 Encrypt — padlock shackle physically drops to lock */}
        <div className={box(0)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1 overflow-visible" aria-hidden="true">
            <motion.path
              key={`shackle-${activeStep === 0 ? 'lock' : 'rest'}`}
              d="M12 16 V11 C12 7 24 7 24 11 V16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              initial={isStatic ? false : { y: activeStep === 0 ? -5 : 0 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
            />
            <rect x="8" y="16" width="20" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="18" cy="23" r="2.2" fill="currentColor" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">AES</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Lock</span>
        </div>

        {/* 02 Wrap key — key slides into envelope */}
        <div className={box(1)}>
          <svg viewBox="0 0 38 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <rect x="3" y="6" width="32" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 2" />
            <motion.g
              key={`key-${activeStep === 1 ? 'slide' : 'rest'}`}
              initial={isStatic ? false : { x: activeStep === 1 ? -10 : 0, opacity: activeStep === 1 ? 0.3 : 1 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <circle cx="13" cy="18" r="4.8" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M18 18 H30 V23 M25 18 V22" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </motion.g>
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Wrap</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Key</span>
        </div>

        {/* 03 Integrity — shield check draws */}
        <div className={box(2)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <path d="M18 4 L30 9 V18 C30 25 24 30 18 32 C12 30 6 25 6 18 V9 Z" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <motion.path
              key={`hmac-${activeStep === 2 ? 'draw' : 'rest'}`}
              d="M12 18 L16 22 L24 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              initial={isStatic ? false : { pathLength: activeStep === 2 ? 0 : 1 }}
              animate={{ pathLength: s(2) || d(2) ? 1 : 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">HMAC</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Check</span>
        </div>

        {/* 04 Sign — pen moves across signature line */}
        <div className={box(3)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1 overflow-visible" aria-hidden="true">
            <motion.path
              key={`sig-${activeStep === 3 ? 'draw' : 'rest'}`}
              d="M6 28 Q12 22 17 27 T30 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              initial={isStatic ? false : { pathLength: activeStep === 3 ? 0 : 1 }}
              animate={{ pathLength: s(3) || d(3) ? 1 : 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              key={`pen-${activeStep === 3 ? 'move' : 'rest'}`}
              d="M9 22 L22 9 L26 13 L13 26 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              initial={isStatic ? false : { x: activeStep === 3 ? -6 : 0 }}
              animate={{ x: activeStep === 3 ? 6 : 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Sign</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Auth</span>
        </div>

        {/* 05 Tampered copy visibly shakes & gets X'd out */}
        <motion.div
          key={`tamper-${activeStep === 4 ? 'shake' : 'idle'}`}
          className={box(4, true)}
          animate={
            !isStatic && activeStep === 4
              ? { x: [0, -5, 5, -4, 4, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <rect x="4" y="4" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <motion.line
              x1="11" y1="11" x2="25" y2="25"
              stroke="currentColor"
              strokeWidth="3"
              initial={isStatic ? false : { pathLength: activeStep === 4 ? 0 : 1 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.28, delay: 0.12 }}
            />
            <motion.line
              x1="25" y1="11" x2="11" y2="25"
              stroke="currentColor"
              strokeWidth="3"
              initial={isStatic ? false : { pathLength: activeStep === 4 ? 0 : 1 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.28, delay: 0.26 }}
            />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Reject</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Tamper</span>
        </motion.div>
      </div>

      <div className="absolute bottom-2.5 left-3 right-3 sm:left-5 sm:right-5 grid grid-cols-5 gap-1.5">
        {TRANSCRIPT_SECURE_STEPS.map((item, idx) => (
          <div
            key={item.num}
            className={`h-1.5 transition-colors duration-300 ${
              s(idx)
                ? idx === 4
                  ? 'bg-pitch'
                  : 'bg-cobalt'
                : d(idx)
                  ? 'bg-pitch'
                  : 'bg-pitch/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
