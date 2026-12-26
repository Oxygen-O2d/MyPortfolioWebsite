import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SystemDesignFlow } from '../types';

interface ArchitectureFlowProps {
  steps: SystemDesignFlow[];
  title?: string;
}

export const ArchitectureFlow: React.FC<ArchitectureFlowProps> = ({ steps, title }) => {
  const [active, setActive] = useState<number>(steps[0]?.step ?? 1);

  return (
    <section className="space-y-3">
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
            {title}
          </h3>
          <span className="font-mono text-xs text-pitch/75">
            Select a step to highlight
          </span>
        </div>
      )}
      <div className="grid grid-cols-1 gap-2.5">
        {steps.map((s, idx) => {
          const selected = active === s.step;
          return (
            <motion.button
              key={s.step}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(s.step)}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05, type: 'spring', stiffness: 280, damping: 24 }}
              className={`w-full text-left border p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 items-start transition-all ${
                selected
                  ? 'bg-white border-2 border-pitch bp-shadow-cobalt'
                  : 'bg-white/95 border-pitch/35 hover:border-pitch'
              }`}
            >
              <span
                className={`shrink-0 px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition-colors ${
                  selected ? 'bg-cobalt text-white' : 'bg-pitch text-white'
                }`}
              >
                0{s.step}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="font-display font-bold text-base text-pitch">
                    {s.phase}
                  </span>
                  <span className="px-2.5 py-0.5 bg-cobalt/10 border border-cobalt text-cobalt font-mono text-xs font-bold">
                    {s.tech}
                  </span>
                </div>
                <p className="text-sm text-pitch/85 leading-relaxed">{s.description}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
