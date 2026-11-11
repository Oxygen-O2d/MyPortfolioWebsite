import React, { useEffect } from 'react';
import { Project } from '../types';
import { X, Github, ExternalLink, ShieldCheck, Zap, AlertTriangle, Layers, GitBranch, ArrowUpRight } from 'lucide-react';
import { ArchitectureFlow } from './ArchitectureFlow';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0d0f17] border border-white/[0.12] rounded-2xl p-6 sm:p-8 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-all"
          aria-label="Close Case Study"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Section */}
        <div className="pr-10 mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {project.category}
            </span>
            <span className="text-xs font-mono text-slate-400">
              Architectural Case Study
            </span>
          </div>

          <h2 id="case-study-title" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-1 font-normal">
            {project.shortTagline}
          </p>
        </div>

        {/* Live Proof Links */}
        <div className="flex flex-wrap items-center gap-3 pb-6 mb-6 border-b border-white/[0.08]">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white border border-white/[0.12] text-xs font-medium transition-all"
          >
            <Github className="w-4 h-4 text-slate-300" />
            <span>Repository & Code</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-medium transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Deployment / Quick Start</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
          )}
        </div>

        {/* Key Metrics Bento */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {caseStudy.measurableOutcomes.map((metric, idx) => (
            <div key={idx} className="glass-panel p-3.5 rounded-xl border border-white/[0.06]">
              <div className="text-xl sm:text-2xl font-mono font-bold text-white text-emerald-400">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-slate-300 mt-0.5">
                {metric.label}
              </div>
              {metric.subtext && (
                <div className="text-[10px] text-slate-400 mt-0.5 leading-tight">
                  {metric.subtext}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 1. Problem Statement & System Design */}
        <div className="space-y-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span>1. The Problem & Architectural Need</span>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal bg-white/[0.02] p-4 rounded-xl border border-white/[0.05]">
              {caseStudy.problemStatement}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              <span>2. System Design & Data Flow</span>
            </div>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal mb-4">
              {caseStudy.systemArchitecture.overview}
            </p>

            {/* Visual Step-by-Step Flow */}
            <ArchitectureFlow
              steps={caseStudy.systemArchitecture.flow}
              title="End-to-End Pipeline Execution Flow"
            />
          </div>
        </div>

        {/* 2. Technical Trade-offs & Decisions */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-4">
            <GitBranch className="w-4 h-4" />
            <span>3. Technical Trade-Offs & Key Decisions</span>
          </div>

          <div className="space-y-3">
            {caseStudy.technicalTradeoffs.map((tradeoff, idx) => (
              <div
                key={idx}
                className="glass-panel p-4 rounded-xl border border-white/[0.06] hover:border-white/[0.12] transition-all"
              >
                <div className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {tradeoff.decision}
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div className="bg-black/20 p-2.5 rounded-lg border border-white/[0.04]">
                    <span className="font-semibold text-slate-300 block mb-1">
                      Engineering Rationale:
                    </span>
                    <span className="text-slate-400">
                      {tradeoff.rationale}
                    </span>
                  </div>
                  <div className="bg-emerald-500/[0.05] p-2.5 rounded-lg border border-emerald-500/10">
                    <span className="font-semibold text-emerald-300 block mb-1">
                      Production Impact:
                    </span>
                    <span className="text-emerald-100/80">
                      {tradeoff.impact}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Bottlenecks Solved */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-3">
            <Zap className="w-4 h-4" />
            <span>4. Critical Bottlenecks Solved</span>
          </div>
          <ul className="space-y-2">
            {caseStudy.bottlenecksSolved.map((bottleneck, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 bg-white/[0.02] p-3 rounded-lg border border-white/[0.04]"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{bottleneck}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Footer */}
        <div className="pt-6 border-t border-white/[0.08]">
          <div className="text-xs font-mono text-slate-400 mb-3">
            Technologies & Libraries:
          </div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="badge-tech px-2.5 py-1 rounded-md text-xs">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
