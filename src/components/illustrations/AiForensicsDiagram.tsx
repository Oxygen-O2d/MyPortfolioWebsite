import React from 'react';
import { DiagramProps, IllustrationStep, stepActive, stepDone } from './types';

export const AI_FORENSICS_STEPS: IllustrationStep[] = [
  { num: '01', label: 'Frames', detail: 'Video is split into sequential frames.' },
  { num: '02', label: 'Face crop', detail: 'Faces are aligned and cropped from each frame.' },
  { num: '03', label: 'Analyze', detail: 'Spatial Xception and SRM noise-residual filters inspect crops.' },
  { num: '04', label: 'Sequence', detail: 'Bi-LSTM tracks temporal consistency across frames.' },
  { num: '05', label: 'Verdict', detail: 'Combined score outputs the classification verdict.' },
];

export const AiForensicsDiagram: React.FC<DiagramProps> = ({ activeStep, isStatic }) => {
  const s = (i: number) => stepActive(activeStep, i, isStatic);
  const d = (i: number) => stepDone(activeStep, i, isStatic);

  const box = (i: number) =>
    `border-2 transition-colors duration-300 p-1.5 sm:p-2.5 flex flex-col items-center justify-center text-center ${
      s(i)
        ? 'bg-cobalt text-white border-pitch'
        : d(i)
          ? 'bg-white text-pitch border-pitch'
          : 'bg-white/85 text-pitch/80 border-pitch/45'
    }`;

  return (
    <div className="w-full h-full bp-grid p-3 sm:p-5 flex items-center justify-center relative select-none">
      <div className="w-full max-w-[680px] grid grid-cols-5 gap-1.5 sm:gap-2.5 items-stretch">
        {/* 01 Video frames */}
        <div className={box(0)}>
          <svg viewBox="0 0 40 32" className="w-7 h-6 sm:w-9 sm:h-7 mb-1" aria-hidden="true">
            <rect x="2" y="8" width="14" height="18" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
            <rect x="9" y="5" width="14" height="18" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.75" />
            <rect x="16" y="2" width="14" height="18" fill="none" stroke="currentColor" strokeWidth="2" />
            <polygon points="21,8 27,11 21,14" fill="currentColor" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Frames</span>
        </div>

        {/* 02 Face crop */}
        <div className={box(1)}>
          <svg viewBox="0 0 36 34" className="w-7 h-6 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <path d="M4 10 V4 H10 M26 4 H32 V10 M32 24 V30 H26 M10 30 H4 V24" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="18" cy="14" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M11 25 C12 21 24 21 25 25" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Crop</span>
        </div>

        {/* 03 Spatial + SRM Residual */}
        <div className="flex flex-col gap-1.5">
          <div className={`${box(2)} flex-1 !p-1 sm:!p-1.5`}>
            <span className="font-mono text-xs font-bold leading-none">Spatial</span>
            <span className="hidden sm:block font-mono text-xs opacity-90">Xception</span>
          </div>
          <div className={`${box(2)} flex-1 !p-1 sm:!p-1.5`}>
            <span className="font-mono text-xs font-bold leading-none">SRM</span>
            <span className="hidden sm:block font-mono text-xs opacity-90">Noise</span>
          </div>
        </div>

        {/* 04 Temporal Bi-LSTM */}
        <div className={box(3)}>
          <svg viewBox="0 0 40 32" className="w-7 h-6 sm:w-9 sm:h-7 mb-1" aria-hidden="true">
            <circle cx="7" cy="16" r="4" fill="currentColor" />
            <circle cx="20" cy="16" r="4" fill="currentColor" />
            <circle cx="33" cy="16" r="4" fill="currentColor" />
            <line x1="11" y1="13" x2="16" y2="13" stroke="currentColor" strokeWidth="1.8" />
            <line x1="24" y1="13" x2="29" y2="13" stroke="currentColor" strokeWidth="1.8" />
            <line x1="16" y1="19" x2="11" y2="19" stroke="currentColor" strokeWidth="1.8" />
            <line x1="29" y1="19" x2="24" y2="19" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Bi-LSTM</span>
        </div>

        {/* 05 Verdict */}
        <div className={box(4)}>
          <svg viewBox="0 0 36 32" className="w-7 h-6 sm:w-8 sm:h-7 mb-1" aria-hidden="true">
            <rect x="4" y="4" width="28" height="24" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M11 16 L16 21 L25 11" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Verdict</span>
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
