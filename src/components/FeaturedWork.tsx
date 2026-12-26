import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { projectsData } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { CaseStudyModal } from './CaseStudyModal';
import { PopOut, TiltPopCard } from './motion/PopOut';

interface FeaturedWorkProps {
  requestedProjectId?: string | null;
  onClearRequestedProject?: () => void;
}

const DEFAULT_VISIBLE_COUNT = 3;

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({
  requestedProjectId,
  onClearRequestedProject,
}) => {
  const [selected, setSelected] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (requestedProjectId) {
      const match = projectsData.find((p) => p.id === requestedProjectId);
      if (match) {
        triggerRef.current = document.activeElement as HTMLElement | null;
        setActive(match);
      }
      onClearRequestedProject?.();
    }
  }, [requestedProjectId, onClearRequestedProject]);

  const cats = [
    'All',
    'LLM & Edge RAG',
    'Deep Learning & Forensics',
    'Computer Vision',
    'Security & Systems',
  ];

  // Category filters always search across all 5 projects
  const matching =
    selected === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selected);

  const visibleProjects =
    selected === 'All' && !showAll
      ? matching.slice(0, DEFAULT_VISIBLE_COUNT)
      : matching;

  const canToggleAll = selected === 'All' && matching.length > DEFAULT_VISIBLE_COUNT;

  const handleOpen = (project: Project, triggerEl: HTMLButtonElement | null) => {
    triggerRef.current = triggerEl;
    setActive(project);
  };

  const handleClose = () => {
    setActive(null);
  };

  return (
    <section id="work" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      <PopOut
        distance={28}
        scaleFrom={0.95}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8"
      >
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt mb-2">
            01 · Projects
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
            Selected <span className="text-cobalt">Projects</span>
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {cats.map((c) => {
            const isSelected = selected === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(c)}
                className={`relative px-3.5 py-2 border-2 border-pitch font-mono text-xs font-bold uppercase transition-colors ${
                  isSelected ? 'text-white bp-shadow-sm' : 'bg-white text-pitch hover:bg-blueprint'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="bp-filter-pill"
                    className="absolute inset-0 bg-cobalt z-0"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {c === 'All' ? `All (${projectsData.length})` : c}
                </span>
              </button>
            );
          })}
        </div>
      </PopOut>

      <div key={`${selected}-${showAll}`} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleProjects.map((p, idx) => {
          const isWide = selected === 'All' && idx === 0;
          return (
            <TiltPopCard
              key={p.id}
              delay={Math.min(idx * 0.07, 0.25)}
              maxTilt={isWide ? 1.8 : 3.5}
              className={isWide ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={p} wide={isWide} onOpenCaseStudy={handleOpen} />
            </TiltPopCard>
          );
        })}
      </div>

      {canToggleAll && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className="px-6 py-3 bg-white text-pitch border-2 border-pitch bp-shadow-sm bp-press hover:bg-cobalt hover:text-white font-mono text-xs font-bold uppercase tracking-wider"
          >
            {showAll
              ? 'Show top 3 projects'
              : `Show all projects (${matching.length})`}
          </button>
        </div>
      )}

      <CaseStudyModal
        project={active}
        onClose={handleClose}
        returnFocusRef={triggerRef}
      />
    </section>
  );
};
