import React from 'react';
import { Project } from '../types';
import { ArrowUpRight, ArrowRight, Laptop } from 'lucide-react';
import { ProjectMedia } from './ProjectMedia';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project, triggerEl: HTMLButtonElement | null) => void;
  wide?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenCaseStudy,
  wide = false,
}) => (
  <article
    className={`bg-white border-2 border-pitch bp-shadow flex flex-col justify-between h-full ${
      wide ? 'md:col-span-2' : ''
    }`}
  >
    {/* Header Bar */}
    <div
      className={`px-5 py-3 border-b-2 border-pitch flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase ${
        project.isFlagship ? 'bg-cobalt text-white' : 'bg-pitch text-white'
      }`}
    >
      <span>
        {project.index} · {project.category}
      </span>
      <span>
        {project.platform} · {project.year}
      </span>
    </div>

    {/* Optional Demo Video / Poster (hidden cleanly if neither exists) */}
    <ProjectMedia projectId={project.id} description={project.demoDescription} />

    {/* Card Body */}
    <div
      className={`p-6 flex-1 flex flex-col justify-between ${
        wide ? 'lg:flex-row lg:gap-8 lg:items-start' : ''
      }`}
    >
      <div className={wide ? 'lg:flex-1' : ''}>
        <h3
          className={`font-display font-bold tracking-tight text-pitch uppercase mb-1.5 ${
            wide ? 'text-3xl sm:text-4xl' : 'text-2xl'
          }`}
        >
          {project.title}
        </h3>
        <p className="font-mono text-xs font-bold text-cobalt mb-3">
          {project.shortTagline}
        </p>
        <p className="text-sm sm:text-base text-pitch/85 leading-relaxed mb-5 max-w-2xl">
          {project.summary}
        </p>
      </div>

      <div className={wide ? 'lg:w-[360px] lg:shrink-0' : ''}>
        <dl className="grid grid-cols-2 border-2 border-pitch divide-x-2 divide-pitch mb-4 bg-blueprint/60">
          {project.keyMetrics.slice(0, 2).map((m, idx) => (
            <div key={idx} className="p-3.5">
              <dd className="font-display text-xl font-bold text-pitch tabular-nums">
                {m.value}
              </dd>
              <dt className="font-mono text-xs font-semibold text-pitch/80 mt-0.5">
                {m.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-1.5 mb-4 lg:mb-0">
          {project.techStack.slice(0, 5).map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 border border-pitch/60 bg-white font-mono text-xs font-semibold text-pitch"
            >
              {t}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="px-2 py-1 font-mono text-xs font-bold text-cobalt">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>
      </div>
    </div>

    {/* Footer */}
    <div className="px-6 py-4 border-t-2 border-pitch bg-blueprint/50 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={(e) => onOpenCaseStudy(project, e.currentTarget)}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-cobalt text-white border-2 border-pitch bp-shadow-sm bp-press font-mono text-xs font-bold uppercase"
      >
        <span>Read case study</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-pitch hover:text-cobalt underline underline-offset-4"
          >
            <span>Source code</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-pitch/80">
            <Laptop className="w-4 h-4" aria-hidden="true" />
            <span>Local desktop app</span>
          </span>
        )}
      </div>
    </div>
  </article>
);
