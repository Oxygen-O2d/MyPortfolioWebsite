import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', code: '00', label: 'Intro' },
  { id: 'work', code: '01', label: 'Projects' },
  { id: 'experience', code: '02', label: 'Experience' },
  { id: 'education', code: '03', label: 'Education' },
  { id: 'skills', code: '04', label: 'Skills' },
  { id: 'contact', code: '05', label: 'Contact' },
];

export const ScrollHUD: React.FC = () => {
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
        if (el.getBoundingClientRect().top <= marker) {
          current = s.id;
        }
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (nearBottom) current = SECTIONS[SECTIONS.length - 1].id;
      setActiveId(current);
    };

    const unsub = scrollYProgress.on('change', (v) => {
      setPct(Math.round(v * 100));
      computeActive();
    });

    const t = window.setTimeout(computeActive, 200);
    window.addEventListener('resize', computeActive, { passive: true });
    return () => {
      unsub();
      window.clearTimeout(t);
      window.removeEventListener('resize', computeActive);
    };
  }, [scrollYProgress]);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] origin-left pointer-events-none bg-cobalt"
        style={{ scaleX: smoothScale, height: 3 }}
      />

      {/* Wide-desktop Right-Edge Section Rail (hidden below 2xl so it never crowds content) */}
      <nav
        aria-label="Section progress navigation"
        className="hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-20 flex-col items-end gap-1 p-2.5 bg-white border-2 border-pitch bp-shadow-sm"
      >
        {SECTIONS.map((s) => {
          const active = activeId === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active ? 'location' : undefined}
              className="group relative flex items-center gap-2 pr-2 pl-1.5 py-1 font-mono text-xs uppercase tracking-wide"
              title={`Jump to ${s.label}`}
            >
              <span
                className={`transition-opacity duration-150 ${
                  active
                    ? 'text-cobalt font-bold opacity-100'
                    : 'opacity-0 group-hover:opacity-100 text-pitch/80'
                }`}
              >
                {s.label}
              </span>
              <span
                className={`tabular-nums ${
                  active ? 'text-cobalt font-bold' : 'text-pitch/75 group-hover:text-pitch'
                }`}
              >
                {s.code}
              </span>
              {active && (
                <motion.span
                  layoutId="scroll-hud-active-bar"
                  className="absolute right-0 top-1 bottom-1 w-[3px] bg-cobalt"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </a>
          );
        })}

        <div className="w-full mt-1 pt-1.5 text-center font-mono text-xs tabular-nums border-t border-pitch/25 text-pitch font-bold">
          {String(pct).padStart(2, '0')}%
        </div>
      </nav>
    </>
  );
};
