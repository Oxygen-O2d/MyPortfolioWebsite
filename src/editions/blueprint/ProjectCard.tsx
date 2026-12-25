import React from 'react';
import { Project } from '../../types';
import { ArrowUpRight, ArrowRight, Laptop } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
  wide?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenCaseStudy,
  wide = false,
}) => (
  <article
    className={`bg-white border-2 border-pitch bp-shadow flex flex-col justify-between ${
      wide ? 'md:col-span-2' : ''
    }`}
  >
    {/* Hard Header Bar */}
    <div className={`px-5 py-2.5 border-b-2 border-pitch flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase ${
      project.isFlagship ? 'bg-cobalt text-white' : 'bg-pitch text-white'
    }`}>
      <span>FIG. {project.index} // {project.category}</span>
      <span>{project.platform} · {project.year}</span>
    </div>

    <div className={`p-6 flex-1 flex flex-col justify-between ${wide ? 'lg:flex-row lg:gap-8 lg:items-start' : ''}`}>
      <div className={wide ? 'lg:flex-1' : ''}>
        <h3 className={`font-display font-bold tracking-tight text-pitch uppercase mb-1.5 ${wide ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
          {project.title}
        </h3>
        <p className="font-mono text-xs font-semibold text-cobalt mb-3">
          {project.shortTagline}
        </p>
        <p className="text-sm text-pitch/80 leading-relaxed mb-5 max-w-2xl">
          {project.summary}
        </p>
      </div>

      <div className={wide ? 'lg:w-[340px] lg:shrink-0' : ''}>
        <div className="grid grid-cols-2 border-2 border-pitch divide-x-2 divide-pitch mb-4 bg-blueprint/60">
          {project.keyMetrics.slice(0, 2).map((m, idx) => (
            <div key={idx} className="p-3">
              <div className="font-display text-xl font-bold text-pitch tabular-nums">{m.value}</div>
              <div className="font-mono text-[10px] font-semibold uppercase text-pitch/70">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5 lg:mb-0">
          {project.techStack.slice(0, 5).map((t) => (
            <span key={t} className="px-2 py-0.5 border border-pitch bg-white font-mono text-[10px] font-semibold text-pitch">
              {t}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="px-2 py-0.5 font-mono text-[10px] font-bold text-cobalt">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>
      </div>
    </div>

    <div className="px-6 py-4 border-t-2 border-pitch bg-blueprint/50 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => onOpenCaseStudy(project)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-cobalt text-white border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase"
      >
        <span>Open Spec Sheet</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase">
        {project.githubUrl ? (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-pitch hover:text-cobalt underline underline-offset-4">
            <span>Repo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-pitch/70">
            <Laptop className="w-3.5 h-3.5" />
            <span>Local App</span>
          </span>
        )}
      </div>
    </div>
  </article>
);
