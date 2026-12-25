import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SystemDesignFlow } from '../../types';

interface ArchitectureFlowProps {
  steps: SystemDesignFlow[];
  title?: string;
}

export const ArchitectureFlow: React.FC<ArchitectureFlowProps> = ({ steps, title }) => {
  const [activeStep, setActiveStep] = useState<number>(steps[0]?.step ?? 1);

  return (
    <div className="my-5">
      {title && (
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {title}
          </span>
          <span className="font-mono text-[10px] text-muted">
            Click step to inspect
          </span>
        </div>
      )}

      <ol className="border border-rule divide-y divide-rule bg-sheet">
        {steps.map((step, idx) => {
          const selected = activeStep === step.step;
          return (
            <motion.li
              key={step.step}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05, type: 'spring', stiffness: 280, damping: 24 }}
              className="relative"
            >
              {selected && (
                <motion.span
                  layoutId="ed-flow-active-stripe"
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-vermilion"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <button
                type="button"
                onClick={() => setActiveStep(step.step)}
                className={`w-full text-left grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 p-4 sm:p-5 items-baseline transition-colors ${
                  selected ? 'bg-linen/55' : 'hover:bg-linen/30'
                }`}
              >
                <div className="sm:col-span-1 font-mono text-xs font-semibold text-vermilion tabular-nums">
                  0{step.step}
                </div>
                <div className="sm:col-span-4">
                  <div className="text-sm font-semibold text-ink leading-snug">
                    {step.phase}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted mt-1">
                    {step.tech}
                  </div>
                </div>
                <p className="sm:col-span-7 text-sm text-graphite leading-relaxed">
                  {step.description}
                </p>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
};
