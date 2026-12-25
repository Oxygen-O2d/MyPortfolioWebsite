import React, { useState } from 'react';
import { Project } from '../../types';
import { projectsData } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { CaseStudyModal } from './CaseStudyModal';

export const FeaturedWork: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    'All',
    'LLM & Edge RAG',
    'Deep Learning & Forensics',
    'Computer Vision',
    'Security & Systems',
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-rule"
    >
      {/* Editorial Section Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
        <div className="lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-3">
            01 / Selected Work
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[0.98] text-ink tracking-tight">
            Architectural <span className="italic">Case Studies</span>
          </h2>
          <p className="text-sm sm:text-base text-graphite leading-relaxed mt-3 max-w-xl">
            Five end-to-end engineering systems spanning offline-first RAG desktops, zero-backend browser retrieval, neural forensics, computer vision, and applied cryptography.
          </p>
        </div>

        {/* Minimal Swiss Category Filter Tabs */}
        <div
          className="lg:col-span-5 flex flex-wrap lg:justify-end gap-x-5 gap-y-2 border-b border-rule pb-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative pb-2 -mb-[9px] font-mono text-[11px] uppercase tracking-[0.08em] transition-colors border-b-2 ${
                  active
                    ? 'text-ink border-vermilion font-semibold'
                    : 'text-muted border-transparent hover:text-ink'
                }`}
              >
                {cat === 'All' ? `All (${projectsData.length})` : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Editorial Grid — Lead Project Full Width */}
      <div key={selectedCategory} className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-filter-in">
        {filteredProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            featuredWide={selectedCategory === 'All' && idx === 0}
            onOpenCaseStudy={(proj) => setActiveModalProject(proj)}
          />
        ))}
      </div>

      {/* Slide-over Monograph Case Study Drawer */}
      <CaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
