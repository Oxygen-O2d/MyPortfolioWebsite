import React from 'react';
import { Project } from '../../types';
import { ArrowUpRight, ArrowRight, Laptop } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
  featuredWide?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenCaseStudy,
  featuredWide = false,
}) => {
  return (
    <article
      className={`group bg-sheet border border-rule hover:border-ink transition-colors duration-200 flex flex-col justify-between ${
        featuredWide ? 'md:col-span-2' : ''
      }`}
    >
      {/* Top Meta Strip */}
      <div className="px-6 py-3 border-b border-rule flex flex-wrap items-center justify-between gap-2 bg-linen/40">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-vermilion tabular-nums">
            {project.index}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
          {project.isFlagship && (
            <span className="text-ink font-semibold px-1.5 py-0.5 border border-ink/25 bg-paper">
              Flagship
            </span>
          )}
          <span>{project.platform}</span>
          <span>·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className={`p-6 sm:p-8 flex-1 flex flex-col justify-between ${featuredWide ? 'lg:flex-row lg:gap-10 lg:items-start' : ''}`}>
        <div className={featuredWide ? 'lg:flex-1' : ''}>
          <h3 className={`font-editorial text-3xl sm:text-4xl text-ink leading-[1.06] tracking-tight mb-2 group-hover:text-vermilion transition-colors ${featuredWide ? 'lg:text-5xl' : ''}`}>
            {project.title}
          </h3>
          <p className="text-sm font-medium text-ink/85 mb-4">
            {project.shortTagline}
          </p>
          <p className="text-sm text-graphite leading-relaxed mb-6 max-w-2xl">
            {project.summary}
          </p>
        </div>

        <div className={featuredWide ? 'lg:w-[340px] lg:shrink-0 flex flex-col justify-between gap-5' : ''}>
          {/* Key Metrics Ledger */}
          <dl className={`grid grid-cols-2 border border-rule divide-x divide-rule mb-5 ${featuredWide ? 'lg:mb-0' : ''}`}>
            {project.keyMetrics.slice(0, 2).map((metric, idx) => (
              <div key={idx} className="p-3.5 bg-paper/70">
                <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  {metric.label}
                </dt>
                <dd className="font-editorial text-2xl sm:text-[26px] text-ink leading-tight mt-0.5 tabular-nums">
                  {metric.value}
                </dd>
                {metric.subtext && (
                  <div className="text-[11px] text-muted leading-tight mt-0.5">
                    {metric.subtext}
                  </div>
                )}
              </div>
            ))}
          </dl>

          {/* Compact Inline Mono Stack */}
          <div className="font-mono text-[11px] text-graphite leading-relaxed mb-6 lg:mb-0">
            {project.techStack.slice(0, 6).join(' · ')}
            {project.techStack.length > 6 && (
              <span className="text-muted"> · +{project.techStack.length - 6} more</span>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-6 py-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:text-vermilion font-medium transition-colors"
          aria-label={`Read architectural case study for ${project.title}`}
        >
          <span>Read Case Study</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </button>

        <div className="flex items-center gap-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite hover:text-ink underline underline-offset-4 decoration-rule hover:decoration-ink transition-colors"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <span>Source</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              <Laptop className="w-3 h-3" />
              <span>Local Desktop App</span>
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-vermilion hover:text-vermilion-dark font-medium transition-colors"
              aria-label={`Live link or quick start for ${project.title}`}
            >
              <span>Details</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
