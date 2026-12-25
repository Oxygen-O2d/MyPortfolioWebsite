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
  const [selected, setSelected] = useState('All');
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    if (requestedProjectId) {
      const match = projectsData.find((p) => p.id === requestedProjectId);
      if (match) setActive(match);
      onClearRequestedProject?.();
    }
  }, [requestedProjectId, onClearRequestedProject]);

  const cats = ['All', 'LLM & Edge RAG', 'Deep Learning & Forensics', 'Computer Vision', 'Security & Systems'];
  const items = selected === 'All' ? projectsData : projectsData.filter((p) => p.category === selected);

  return (
    <section id="work" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      <PopOut distance={30} scaleFrom={0.94} className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <span className="inline-block px-2.5 py-1 bg-pitch text-white font-mono text-[11px] font-bold uppercase mb-3">
            SECTION 01 // SYSTEMS CATALOG
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
            Shipped <span className="text-cobalt">Architectures</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {cats.map((c) => {
            const isSelected = selected === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setSelected(c)}
                className={`relative px-3 py-1.5 border-2 border-pitch font-mono text-[11px] font-bold uppercase transition-colors ${
                  isSelected ? 'text-white bp-shadow-sm' : 'bg-white text-pitch hover:bg-blueprint'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="bp-filter-pill"
                    className="absolute inset-0 bg-cobalt -z-0"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{c}</span>
              </button>
            );
          })}
        </div>
      </PopOut>

      <div key={selected} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((p, idx) => {
          const isWide = selected === 'All' && idx === 0;
          return (
            <TiltPopCard
              key={p.id}
              delay={Math.min(idx * 0.08, 0.3)}
              maxTilt={isWide ? 2.2 : 4.2}
              className={isWide ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={p} wide={isWide} onOpenCaseStudy={setActive} />
            </TiltPopCard>
          );
        })}
      </div>

      <CaseStudyModal project={active} onClose={() => setActive(null)} />
    </section>
  );
};
