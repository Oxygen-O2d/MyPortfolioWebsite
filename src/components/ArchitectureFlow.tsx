import React from 'react';
import { SystemDesignFlow } from '../types';
import { Cpu } from 'lucide-react';

interface ArchitectureFlowProps {
  steps: SystemDesignFlow[];
  title?: string;
}

export const ArchitectureFlow: React.FC<ArchitectureFlowProps> = ({ steps, title }) => {
  return (
    <div className="space-y-4 my-6">
      {title && (
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5" />
          <span>{title}</span>
        </div>
      )}

      <div className="relative pl-6 sm:pl-8 space-y-4 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-3 before:bottom-3 before:w-[2px] before:bg-white/[0.08]">
        {steps.map((step) => (
          <div key={step.step} className="relative group">
            {/* Step Node Indicator */}
            <div className="absolute -left-6 sm:-left-8 top-1.5 w-5 h-5 rounded-full bg-surface-100 border border-emerald-500/40 text-emerald-400 font-mono text-[10px] font-bold flex items-center justify-center group-hover:border-emerald-400 group-hover:scale-110 transition-all">
              {step.step}
            </div>

            <div className="glass-panel p-3.5 sm:p-4 rounded-xl border border-white/[0.06] group-hover:border-white/[0.14] transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="text-sm font-semibold text-slate-100">
                  {step.phase}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-emerald-300 border border-white/[0.08]">
                  {step.tech}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
