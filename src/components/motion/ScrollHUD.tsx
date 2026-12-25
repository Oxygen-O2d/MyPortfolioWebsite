import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PortfolioEdition } from '../../utils/weeklyEdition';

interface ScrollHUDProps {
  edition: PortfolioEdition;
}

const SECTIONS = [
  { id: 'hero', code: '00', label: 'Intro' },
  { id: 'work', code: '01', label: 'Work' },
  { id: 'experience', code: '02', label: 'Exp' },
  { id: 'education', code: '03', label: 'Edu' },
  { id: 'skills', code: '04', label: 'Stack' },
  { id: 'contact', code: '05', label: 'Call' },
];

export const ScrollHUD: React.FC<ScrollHUDProps> = ({ edition }) => {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState('hero');
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const computeActive = () => {
      const marker = window.innerHeight * 0.35;
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = s.id;
        }
      }
      // If scrolled to the very bottom, activate Contact
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (nearBottom) current = SECTIONS[SECTIONS.length - 1].id;
      setActiveId(current);
    };

    const unsub = scrollYProgress.on('change', (v) => {
      setPct(Math.round(v * 100));
      computeActive();
    });

    const t = window.setTimeout(computeActive, 250);
    window.addEventListener('resize', computeActive, { passive: true });
    return () => {
      unsub();
      window.clearTimeout(t);
      window.removeEventListener('resize', computeActive);
    };
  }, [scrollYProgress, edition]);

  const isEditorial = edition === 'editorial';

  return (
    <>
      {/* Top Scroll Progress Rail */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] origin-left pointer-events-none"
        style={{
          scaleX: smoothScale,
          height: isEditorial ? 2 : 3,
          backgroundColor: isEditorial ? 'var(--accent)' : '#1446D6',
        }}
      />

      {/* Desktop Right-Edge Section Spy Rail (compact, never overlaps max-w-7xl content) */}
      <nav
        aria-label="Section progress navigation"
        className={`hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-20 flex-col items-end gap-1 p-2 ${
          isEditorial
            ? 'bg-paper/90 border border-rule backdrop-blur-sm'
            : 'bg-white border-2 border-pitch bp-shadow-sm'
        }`}
      >
        {SECTIONS.map((s) => {
          const active = activeId === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group relative flex items-center gap-2 px-1.5 py-1 font-mono text-[10px] uppercase tracking-wider"
              title={`Jump to ${s.label}`}
            >
              <span
                className={`transition-all duration-200 ${
                  active
                    ? isEditorial
                      ? 'text-vermilion font-semibold opacity-100 translate-x-0'
                      : 'text-cobalt font-bold opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-muted'
                }`}
              >
                {s.label}
              </span>
              <span
                className={`tabular-nums transition-colors ${
                  active
                    ? isEditorial
                      ? 'text-ink font-semibold'
                      : 'text-cobalt font-bold'
                    : 'text-muted group-hover:text-ink'
                }`}
              >
                {s.code}
              </span>
              {active && (
                <motion.span
                  layoutId={`scroll-hud-active-bar-${edition}`}
                  className={`absolute right-0 top-1 bottom-1 w-[2px] ${
                    isEditorial ? 'bg-vermilion' : 'bg-cobalt'
                  }`}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </a>
          );
        })}

        <div
          className={`w-full mt-1 pt-1.5 text-center font-mono text-[9px] tabular-nums border-t ${
            isEditorial ? 'border-rule text-muted' : 'border-pitch/25 text-pitch font-bold'
          }`}
        >
          {String(pct).padStart(2, '0')}%
        </div>
      </nav>
    </>
  );
};
