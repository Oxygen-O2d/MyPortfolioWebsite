import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../../types';
import { projectsData } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { CaseStudyModal } from './CaseStudyModal';
import { PopOut, TiltPopCard } from '../../components/motion/PopOut';

interface FeaturedWorkProps {
  requestedProjectId?: string | null;
  onClearRequestedProject?: () => void;
}

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({
  requestedProjectId,
  onClearRequestedProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  useEffect(() => {
    if (requestedProjectId) {
      const match = projectsData.find((p) => p.id === requestedProjectId);
      if (match) setActiveModalProject(match);
      onClearRequestedProject?.();
    }
  }, [requestedProjectId, onClearRequestedProject]);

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
    <section id="work" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Editorial Section Header */}
      <PopOut distance={32} scaleFrom={0.95} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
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

        {/* Animated Swiss Category Filter Tabs with shared layoutId underline */}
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
                className={`relative pb-2 -mb-[9px] font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  active ? 'text-ink font-semibold' : 'text-muted hover:text-ink'
                }`}
              >
                {cat === 'All' ? `All (${projectsData.length})` : cat}
                {active && (
                  <motion.span
                    layoutId="editorial-filter-underline"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-vermilion"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </PopOut>

      {/* Asymmetric Pop-Out 3D Tilt Grid */}
      <div key={selectedCategory} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => {
          const isWide = selectedCategory === 'All' && idx === 0;
          return (
            <TiltPopCard
              key={project.id}
              delay={Math.min(idx * 0.08, 0.3)}
              maxTilt={isWide ? 2.2 : 4.2}
              className={isWide ? 'md:col-span-2' : ''}
            >
              <ProjectCard
                project={project}
                featuredWide={isWide}
                onOpenCaseStudy={(proj) => setActiveModalProject(proj)}
              />
            </TiltPopCard>
          );
        })}
      </div>

      {/* Slide-over Monograph Case Study Drawer */}
      <CaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
