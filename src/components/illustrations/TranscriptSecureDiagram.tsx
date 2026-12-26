import React from 'react';
import { DiagramProps, IllustrationStep, stepActive, stepDone } from './types';

export const TRANSCRIPT_SECURE_STEPS: IllustrationStep[] = [
  { num: '01', label: 'Encrypt', detail: 'Transcript payload encrypted with AES-256-GCM.' },
  { num: '02', label: 'Wrap key', detail: 'Session key wrapped with RSA / ECC.' },
  { num: '03', label: 'Integrity', detail: 'HMAC-SHA256 checks for modifications.' },
  { num: '04', label: 'Sign', detail: 'Digital signature authenticates the sender.' },
  { num: '05', label: 'Rejected', detail: 'A tampered copy fails verification and is rejected.' },
];

export const TranscriptSecureDiagram: React.FC<DiagramProps> = ({ activeStep, isStatic }) => {
  const s = (i: number) => stepActive(activeStep, i, isStatic);
  const d = (i: number) => stepDone(activeStep, i, isStatic);

  const box = (i: number, danger = false) =>
    `border-2 transition-colors duration-300 p-1.5 sm:p-2.5 flex flex-col items-center justify-center text-center ${
      s(i)
        ? danger
          ? 'bg-pitch text-white border-pitch'
          : 'bg-cobalt text-white border-pitch'
        : d(i)
          ? 'bg-white text-pitch border-pitch'
          : 'bg-white/85 text-pitch/80 border-pitch/45'
    }`;

  return (
    <div className="w-full h-full bp-grid p-3 sm:p-5 flex items-center justify-center relative select-none">
      <div className="w-full max-w-[680px] grid grid-cols-5 gap-1.5 sm:gap-2.5 items-stretch">
        {/* 01 Encrypt */}
        <div className={box(0)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <rect x="8" y="16" width="20" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M12 16 V11 C12 7 24 7 24 11 V16" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="18" cy="23" r="2.2" fill="currentColor" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">AES</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Encrypt</span>
        </div>

        {/* 02 Wrap key */}
        <div className={box(1)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <circle cx="12" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M17 18 H30 V23 M25 18 V22" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <rect x="3" y="6" width="30" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Wrap</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Key</span>
        </div>

        {/* 03 Check integrity */}
        <div className={box(2)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <path d="M18 4 L30 9 V18 C30 25 24 30 18 32 C12 30 6 25 6 18 V9 Z" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M12 18 L16 22 L24 13" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">HMAC</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Check</span>
        </div>

        {/* 04 Sign */}
        <div className={box(3)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <path d="M6 27 L24 9 L29 14 L11 32 H6 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="18" y1="30" x2="31" y2="30" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Sign</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Verify</span>
        </div>

        {/* 05 Tampered copy rejected */}
        <div className={box(4, true)}>
          <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8 mb-1" aria-hidden="true">
            <rect x="4" y="4" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <line x1="11" y1="11" x2="25" y2="25" stroke="currentColor" strokeWidth="2.8" />
            <line x1="25" y1="11" x2="11" y2="25" stroke="currentColor" strokeWidth="2.8" />
          </svg>
          <span className="font-mono text-xs font-bold leading-tight">Reject</span>
          <span className="hidden sm:block font-mono text-xs opacity-90">Tamper</span>
        </div>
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
