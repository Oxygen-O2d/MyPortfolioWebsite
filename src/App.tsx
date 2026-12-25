import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { PortfolioEdition, resolveInitialEdition } from './utils/weeklyEdition';
import { useScrollFlow } from './utils/useScrollFlow';

const loadEditorial = () => import('./editions/editorial/EditorialApp');
const loadBlueprint = () => import('./editions/blueprint/BlueprintApp');

const EditorialApp = lazy(loadEditorial);
const BlueprintApp = lazy(loadBlueprint);

function applyDocumentEdition(edition: PortfolioEdition) {
  document.documentElement.setAttribute('data-edition', edition);
  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon) {
    favicon.setAttribute(
      'href',
      edition === 'editorial' ? './favicon-editorial.svg' : './favicon-blueprint.svg'
    );
  }
  const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
  if (appleIcon) {
    appleIcon.setAttribute(
      'href',
      edition === 'editorial' ? './favicon-editorial.svg' : './favicon-blueprint.svg'
    );
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', edition === 'editorial' ? '#F6F4EF' : '#EBF0F4');
  }
}

type CurtainPhase = 'idle' | 'entering' | 'exiting';

export const App: React.FC = () => {
  const [schedule] = useState(() => resolveInitialEdition());
  const [edition, setEdition] = useState<PortfolioEdition>(schedule.edition);
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>('idle');
  const [curtainTarget, setCurtainTarget] = useState<PortfolioEdition>(schedule.edition);
  const [flowKey, setFlowKey] = useState(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    applyDocumentEdition(edition);
  }, [edition]);

  // Preload alternate edition in the background for instant curtain hand-off
  useEffect(() => {
    const id = window.setTimeout(() => {
      if (edition === 'editorial') void loadBlueprint();
      else void loadEditorial();
    }, 600);
    return () => window.clearTimeout(id);
  }, [edition]);

  // Clear pending transition timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Re-attach scroll-reveal flow whenever edition changes
  useScrollFlow(`${edition}-${flowKey}`);

  const handleSwitchEdition = () => {
    if (curtainPhase !== 'idle') return;

    const next: PortfolioEdition = edition === 'editorial' ? 'blueprint' : 'editorial';
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const commitSwitch = () => {
      setEdition(next);
      setFlowKey((k) => k + 1);
      const url = new URL(window.location.href);
      url.searchParams.set('edition', next);
      window.history.replaceState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    if (prefersReduced) {
      commitSwitch();
      return;
    }

    // Ensure target chunk is loaded before revealing
    const preloadPromise = next === 'blueprint' ? loadBlueprint() : loadEditorial();
    setCurtainTarget(next);
    setCurtainPhase('entering');

    const swapTimer = window.setTimeout(async () => {
      await preloadPromise;
      commitSwitch();
      setCurtainPhase('exiting');

      const doneTimer = window.setTimeout(() => {
        setCurtainPhase('idle');
      }, 460);
      timersRef.current.push(doneTimer);
    }, 340);

    timersRef.current.push(swapTimer);
  };

  const targetMeta =
    curtainTarget === 'blueprint'
      ? {
          bg: '#1446D6',
          border: '#0D1117',
          ink: '#FFFFFF',
          code: `W${String(schedule.isoWeek).padStart(2, '0')} // REV.C`,
          label: 'Technical Blueprint Studio',
        }
      : {
          bg: '#141413',
          border: '#C8431A',
          ink: '#F6F4EF',
          code: `W${String(schedule.isoWeek).padStart(2, '0')} // EDITION A`,
          label: 'Warm Paper Swiss Editorial',
        };

  return (
    <>
      <Suspense
        fallback={
          <div
            className="min-h-screen flex items-center justify-center font-mono text-xs uppercase tracking-widest"
            style={{
              backgroundColor: edition === 'editorial' ? '#F6F4EF' : '#EBF0F4',
              color: edition === 'editorial' ? '#141413' : '#0D1117',
            }}
          >
            Loading Week {schedule.isoWeek} Edition...
          </div>
        }
      >
        <div key={`${edition}-${flowKey}`} className="edition-stage-enter">
          {edition === 'editorial' ? (
            <EditorialApp isoWeek={schedule.isoWeek} onSwitchEdition={handleSwitchEdition} />
          ) : (
            <BlueprintApp isoWeek={schedule.isoWeek} onSwitchEdition={handleSwitchEdition} />
          )}
        </div>
      </Suspense>

      {/* Architectural Wipe Curtain for Edition Rotation */}
      {curtainPhase !== 'idle' && (
        <div
          aria-hidden="true"
          className={`edition-curtain ${
            curtainPhase === 'entering' ? 'edition-curtain-enter' : 'edition-curtain-exit'
          }`}
          style={{
            backgroundColor: targetMeta.bg,
            color: targetMeta.ink,
            borderColor: targetMeta.border,
          }}
        >
          <div className="edition-curtain-inner">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-80">
              {targetMeta.code}
            </span>
            <span
              className="text-3xl sm:text-5xl tracking-tight leading-tight mt-2"
              style={{
                fontFamily:
                  curtainTarget === 'editorial'
                    ? '"Instrument Serif", Georgia, serif'
                    : '"Space Grotesk", sans-serif',
                fontStyle: curtainTarget === 'editorial' ? 'italic' : 'normal',
                fontWeight: curtainTarget === 'editorial' ? 400 : 700,
                textTransform: curtainTarget === 'blueprint' ? 'uppercase' : 'none',
              }}
            >
              {targetMeta.label}
            </span>
            <span className="edition-curtain-progress mt-5" />
          </div>
        </div>
      )}
    </>
  );
};

export default App;
