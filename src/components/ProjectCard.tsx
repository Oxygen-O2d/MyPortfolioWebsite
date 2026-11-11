import React from 'react';
import { Project } from '../types';
import { Github, ExternalLink, ArrowRight, Layers, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy }) => {
  return (
    <article
      className={`glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between border ${
        project.isFlagship ? 'border-emerald-500/30' : 'border-white/[0.08]'
      } relative overflow-hidden`}
    >
      {/* Flagship accent glow */}
      {project.isFlagship && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/[0.08] rounded-bl-full pointer-events-none" />
      )}

      <div>
        {/* Category & Flagship tag */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] text-emerald-400 border border-emerald-500/20">
            {project.category}
          </span>
          {project.isFlagship && (
            <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400/90 font-medium">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>Flagship</span>
            </span>
          )}
        </div>

        {/* Title & Tagline */}
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1 mb-4">
          {project.shortTagline}
        </p>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal mb-5">
          {project.summary}
        </p>

        {/* Scannable Key Metrics Grid (Recruiter scan < 60s) */}
        <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-black/30 border border-white/[0.05] mb-5">
          {project.keyMetrics.slice(0, 2).map((metric, idx) => (
            <div key={idx}>
              <div className="text-lg font-mono font-bold text-emerald-400">
                {metric.value}
              </div>
              <div className="text-[11px] font-medium text-slate-300">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.techStack.slice(0, 5).map((tech) => (
            <span key={tech} className="badge-tech px-2 py-0.5 rounded text-[11px]">
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="badge-tech px-2 py-0.5 rounded text-[11px] text-slate-400">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
        <button
          onClick={() => onOpenCaseStudy(project)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-emerald-500/20 text-slate-100 hover:text-emerald-300 border border-white/[0.1] hover:border-emerald-500/30 text-xs font-semibold transition-all group"
          aria-label={`Open Architectural Case Study for ${project.title}`}
        >
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>Architecture Study</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-all"
            aria-label={`GitHub repository for ${project.title}`}
          >
            <Github className="w-4 h-4" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-emerald-400 hover:text-emerald-300 bg-emerald-500/[0.08] hover:bg-emerald-500/20 border border-emerald-500/20 transition-all"
              aria-label={`Live link for ${project.title}`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
