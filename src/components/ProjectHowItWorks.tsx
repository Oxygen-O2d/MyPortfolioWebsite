import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { IllustrationStep } from './illustrations/types';
import {
  LocalPdfRagDiagram,
  LOCAL_PDF_RAG_STEPS,
} from './illustrations/LocalPdfRagDiagram';
import {
  PdfRagCopilotDiagram,
  PDF_RAG_COPILOT_STEPS,
} from './illustrations/PdfRagCopilotDiagram';
import {
  AiForensicsDiagram,
  AI_FORENSICS_STEPS,
} from './illustrations/AiForensicsDiagram';
import {
  AlprVisionDiagram,
  ALPR_VISION_STEPS,
} from './illustrations/AlprVisionDiagram';
import {
  TranscriptSecureDiagram,
  TRANSCRIPT_SECURE_STEPS,
} from './illustrations/TranscriptSecureDiagram';

interface ProjectHowItWorksProps {
  projectId: string;
  description: string;
}

const STEP_INTERVAL_MS = 1500; // 5 steps x 1.5s = 7.5s seamless loop

const DIAGRAMS: Record<
  string,
  {
    steps: IllustrationStep[];
    render: (activeStep: number, isStatic: boolean) => React.ReactNode;
  }
> = {
  'local-pdf-rag': {
    steps: LOCAL_PDF_RAG_STEPS,
    render: (step, isStatic) => (
      <LocalPdfRagDiagram activeStep={step} isStatic={isStatic} />
    ),
  },
  'pdf-rag-copilot': {
    steps: PDF_RAG_COPILOT_STEPS,
    render: (step, isStatic) => (
      <PdfRagCopilotDiagram activeStep={step} isStatic={isStatic} />
    ),
  },
  'ai-forensics': {
    steps: AI_FORENSICS_STEPS,
    render: (step, isStatic) => (
      <AiForensicsDiagram activeStep={step} isStatic={isStatic} />
    ),
  },
  'alpr-vision': {
    steps: ALPR_VISION_STEPS,
    render: (step, isStatic) => (
      <AlprVisionDiagram activeStep={step} isStatic={isStatic} />
    ),
  },
  'transcript-secure-exchange': {
    steps: TRANSCRIPT_SECURE_STEPS,
    render: (step, isStatic) => (
      <TranscriptSecureDiagram activeStep={step} isStatic={isStatic} />
    ),
  },
};

export const ProjectHowItWorks: React.FC<ProjectHowItWorksProps> = ({
  projectId,
  description,
}) => {
  const entry = DIAGRAMS[projectId];
  const containerRef = useRef<HTMLElement>(null);

  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const totalSteps = entry?.steps.length ?? 5;
  const shouldAdvance = inView && !paused && !reducedMotion;

  useEffect(() => {
    if (!shouldAdvance) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % totalSteps);
    }, STEP_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldAdvance, totalSteps]);

  if (!entry) return null;

  const isStatic = reducedMotion;
  const current = entry.steps[step] ?? entry.steps[0];

  return (
    <figure ref={containerRef} className="border-b-2 border-pitch bg-white">
      {/* Top bar clearly labeling this as an illustration, with Pause/Play */}
      <div className="px-4 py-2 bg-blueprint border-b-2 border-pitch flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-pitch">
          <span
            aria-hidden="true"
            className={`w-2 h-2 inline-block ${
              shouldAdvance ? 'bg-cobalt' : 'bg-pitch'
            }`}
          />
          <span>How it works</span>
        </span>

        {!reducedMotion ? (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={
              paused
                ? 'Play how it works animation'
                : 'Pause how it works animation'
            }
            aria-pressed={paused}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white text-pitch border border-pitch hover:bg-cobalt hover:text-white font-mono text-xs font-bold uppercase transition-colors"
          >
            {paused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        ) : (
          <span className="font-mono text-xs font-semibold text-pitch/80">
            All steps shown
          </span>
        )}
      </div>

      {/* Fixed 16:9 Vector Diagram Stage */}
      <div
        role="img"
        aria-label={description}
        className="relative aspect-video w-full overflow-hidden border-b border-pitch/25"
      >
        {entry.render(isStatic ? -1 : step, isStatic)}
      </div>

      {/* Active step readout (always >= 12px/14px legible HTML text at 390px) */}
      {isStatic ? (
        <div className="px-4 py-3 bg-blueprint/30 border-b border-pitch/20">
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs text-pitch">
            {entry.steps.map((st) => (
              <li key={st.num} className="leading-snug">
                <strong className="font-mono text-cobalt">{st.num} {st.label}:</strong>{' '}
                <span>{st.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div className="px-4 py-2.5 bg-blueprint/30 border-b border-pitch/20 flex items-baseline gap-2.5 min-h-[44px]">
          <span className="shrink-0 font-mono text-xs font-bold text-cobalt tabular-nums">
            {current.num}/{String(totalSteps).padStart(2, '0')} {current.label}
          </span>
          <span className="text-sm text-pitch leading-snug">{current.detail}</span>
        </div>
      )}

      <figcaption className="px-4 py-2.5 text-sm text-pitch/80 bg-white leading-snug">
        {description}
      </figcaption>
    </figure>
  );
};
