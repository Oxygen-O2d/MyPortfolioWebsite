import React from 'react';
import { motion } from 'framer-motion';
import { DiagramProps, IllustrationStep, stepActive, stepDone } from './types';

export const AI_FORENSICS_STEPS: IllustrationStep[] = [
  { num: '01', label: 'Frames', detail: 'Video frames slide into the pipeline in order.' },
  { num: '02', label: 'Face crop', detail: 'Aligned face crop locks onto each frame.' },
  { num: '03', label: 'Analyze', detail: 'The crop splits into spatial Xception and SRM noise views.' },
  { num: '04', label: 'Timeline', detail: 'Both views join the Bi-LSTM temporal sequence.' },
  { num: '05', label: 'Verdict', detail: 'Combined score outputs the classification verdict.' },
];

export const AiForensicsDiagram: React.FC<DiagramProps> = ({ activeStep, isStatic }) => {
  const s = (i: number) => stepActive(activeStep, i, isStatic);
  const d = (i: number) => stepDone(activeStep, i, isStatic);

  const box = (i: number) =>
    `relative border-2 transition-colors duration-300 p-1.5 sm:p-2.5 flex flex-col items-center justify-center text-center ${
      s(i)
        ? 'bg-cobalt text-white border-pitch'
        : d(i)
          ? 'bg-white text-pitch border-pitch'
          : 'bg-white/85 text-pitch/80 border-pitch/45'
    }`;

  return (
    <div className="w-full h-full bp-grid p-3 sm:p-5 flex items-center justify-center relative overflow-hidden select-none">
      <div className="w-full max-w-[680px] relative">
        {/* Moving split tokens from Face Crop -> Spatial & SRM views */}
        {!isStatic && activeStep === 2 && (
          <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
            <motion.span
              key={`split-up-${activeStep}`}
              className="absolute w-3 h-3 bg-cobalt border border-pitch"
              initial={{ left: '34%', top: '44%', opacity: 1 }}
              animate={{ left: '46%', top: '23%', opacity: [1, 1, 0] }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              key={`split-dn-${activeStep}`}
              className="absolute w-3 h-3 bg-pitch border border-white"
              initial={{ left: '34%', top: '44%', opacity: 1 }}
              animate={{ left: '46%', top: '67%', opacity: [1, 1, 0] }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        )}

        {/* Moving join token into Bi-LSTM timeline */}
        {!isStatic && activeStep === 3 && (
          <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
            <motion.span
              key={`join-up-${activeStep}`}
              className="absolute w-2.5 h-2.5 rounded-full bg-cobalt border border-pitch"
              initial={{ left: '56%', top: '24%', opacity: 1 }}
              animate={{ left: '66%', top: '45%', opacity: [1, 1, 0] }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              key={`join-dn-${activeStep}`}
              className="absolute w-2.5 h-2.5 rounded-full bg-pitch border border-white"
              initial={{ left: '56%', top: '68%', opacity: 1 }}
              animate={{ left: '66%', top: '45%', opacity: [1, 1, 0] }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        )}

        <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5 items-stretch">
          {/* 01 Video frames slide in */}
          <div className={box(0)}>
            <svg viewBox="0 0 42 32" className="w-8 h-6 sm:w-10 sm:h-7 mb-1 overflow-visible" aria-hidden="true">
              {[0, 1, 2].map((k) => (
                <motion.rect
                  key={`${k}-${activeStep === 0 ? 'in' : 'rest'}`}
                  x={2 + k * 7}
                  y={9 - k * 3}
                  width="15"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  opacity={0.45 + k * 0.27}
                  initial={isStatic ? false : { x: activeStep === 0 ? -12 : 0, opacity: activeStep === 0 ? 0 : 0.45 + k * 0.27 }}
                  animate={{ x: 0, opacity: 0.45 + k * 0.27 }}
                  transition={{ duration: 0.4, delay: k * 0.16, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}
              <polygon points="21,9 27,12 21,15" fill="currentColor" />
            </svg>
            <span className="font-mono text-xs font-bold leading-tight">Frames</span>
          </div>

          {/* 02 Face crop brackets snap inward */}
          <div className={box(1)}>
            <svg viewBox="0 0 36 34" className="w-7 h-6 sm:w-8 sm:h-8 mb-1 overflow-visible" aria-hidden="true">
              <motion.path
                key={`reticle-${activeStep === 1 ? 'snap' : 'rest'}`}
                d="M4 10 V4 H10 M26 4 H32 V10 M32 24 V30 H26 M10 30 H4 V24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                initial={isStatic ? false : { scale: activeStep === 1 ? 1.25 : 1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '18px 17px' }}
              />
              <circle cx="18" cy="14" r="4.8" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M11 25 C12 21 24 21 25 25" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="font-mono text-xs font-bold leading-tight">Crop</span>
          </div>

          {/* 03 Split into Spatial + SRM views */}
          <div className="flex flex-col gap-1.5">
            <motion.div
              className={`${box(2)} flex-1 !p-1 sm:!p-1.5`}
              animate={!isStatic && activeStep === 2 ? { y: [8, -2, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="font-mono text-xs font-bold leading-none">Spatial</span>
              <span className="hidden sm:block font-mono text-xs opacity-90">Xception</span>
            </motion.div>
            <motion.div
              className={`${box(2)} flex-1 !p-1 sm:!p-1.5`}
              animate={!isStatic && activeStep === 2 ? { y: [-8, 2, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <span className="font-mono text-xs font-bold leading-none">SRM</span>
              <span className="hidden sm:block font-mono text-xs opacity-90">Noise</span>
            </motion.div>
          </div>

          {/* 04 Temporal Bi-LSTM timeline with traveling pulse */}
          <div className={box(3)}>
            <svg viewBox="0 0 42 32" className="w-8 h-6 sm:w-10 sm:h-7 mb-1" aria-hidden="true">
              <line x1="6" y1="16" x2="36" y2="16" stroke="currentColor" strokeWidth="2" opacity="0.45" />
              {[7, 21, 35].map((cx, k) => (
                <motion.circle
                  key={`${cx}-${activeStep === 3 ? 'p' : 'r'}`}
                  cx={cx}
                  cy="16"
                  r="4"
                  fill="currentColor"
                  initial={false}
                  animate={!isStatic && activeStep === 3 ? { scale: [1, 1.45, 1] } : { scale: 1 }}
                  transition={{ duration: 0.35, delay: k * 0.22 }}
                  style={{ transformOrigin: `${cx}px 16px` }}
                />
              ))}
              {!isStatic && activeStep === 3 && (
                <motion.circle
                  key={`pulse-${activeStep}`}
                  cy="16"
                  r="2.6"
                  fill="#FFFFFF"
                  stroke="#0D1117"
                  strokeWidth="1"
                  initial={{ cx: 7 }}
                  animate={{ cx: 35 }}
                  transition={{ duration: 0.85, ease: 'linear' }}
                />
              )}
            </svg>
            <span className="font-mono text-xs font-bold leading-tight">Bi-LSTM</span>
          </div>

          {/* 05 Verdict check draws in */}
          <div className={box(4)}>
            <svg viewBox="0 0 36 32" className="w-7 h-6 sm:w-8 sm:h-7 mb-1" aria-hidden="true">
              <rect x="4" y="4" width="28" height="24" fill="none" stroke="currentColor" strokeWidth="2" />
              <motion.path
                key={`vchk-${activeStep === 4 ? 'draw' : 'rest'}`}
                d="M11 16 L16 21 L25 11"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                initial={isStatic ? false : { pathLength: activeStep === 4 ? 0 : 1 }}
                animate={{ pathLength: s(4) || d(4) ? 1 : 0.25 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <span className="font-mono text-xs font-bold leading-tight">Verdict</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-2.5 left-3 right-3 sm:left-5 sm:right-5 grid grid-cols-5 gap-1.5">
        {AI_FORENSICS_STEPS.map((item, idx) => (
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
