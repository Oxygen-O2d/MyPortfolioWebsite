import React from 'react';
import { SystemDesignFlow } from '../../types';

interface ArchitectureFlowProps {
  steps: SystemDesignFlow[];
  title?: string;
}

export const ArchitectureFlow: React.FC<ArchitectureFlowProps> = ({ steps, title }) => (
  <div className="space-y-3">
    {title && (
      <div className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
        {title}
      </div>
    )}
    <div className="grid grid-cols-1 gap-2.5">
      {steps.map((s) => (
        <div key={s.step} className="bg-white border-2 border-pitch p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 items-start">
          <span className="shrink-0 px-2.5 py-1 bg-pitch text-white font-mono text-xs font-bold tabular-nums">
            0{s.step}
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span className="font-display font-bold text-base text-pitch">{s.phase}</span>
              <span className="px-2 py-0.5 bg-cobalt/10 border border-cobalt text-cobalt font-mono text-[10px] font-bold uppercase">
                {s.tech}
              </span>
            </div>
            <p className="text-sm text-pitch/80 leading-relaxed">{s.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);
