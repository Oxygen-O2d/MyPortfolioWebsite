import React from 'react';
import { SystemDesignFlow } from '../../types';

interface ArchitectureFlowProps {
  steps: SystemDesignFlow[];
  title?: string;
}

export const ArchitectureFlow: React.FC<ArchitectureFlowProps> = ({ steps, title }) => {
  return (
    <div className="my-5">
      {title && (
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-3">
          {title}
        </div>
      )}

      <ol className="border-t border-l border-r border-rule divide-y divide-rule bg-sheet">
        {steps.map((step) => (
          <li
            key={step.step}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 p-4 sm:p-5 items-baseline hover:bg-linen/40 transition-colors"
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
          </li>
        ))}
      </ol>
    </div>
  );
};
