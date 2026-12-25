import React, { useState } from 'react';
import { Project } from '../../types';
import { projectsData } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { CaseStudyModal } from './CaseStudyModal';

export const FeaturedWork: React.FC = () => {
  const [selected, setSelected] = useState('All');
  const [active, setActive] = useState<Project | null>(null);

  const cats = ['All', 'LLM & Edge RAG', 'Deep Learning & Forensics', 'Computer Vision', 'Security & Systems'];
  const items = selected === 'All' ? projectsData : projectsData.filter((p) => p.category === selected);

  return (
    <section id="work" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <span className="inline-block px-2.5 py-1 bg-pitch text-white font-mono text-[11px] font-bold uppercase mb-3">
            SECTION 01 // SYSTEMS CATALOG
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-pitch">
            Shipped <span className="text-cobalt">Architectures</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelected(c)}
              className={`px-3 py-1.5 border-2 border-pitch font-mono text-[11px] font-bold uppercase transition-colors ${
                selected === c ? 'bg-cobalt text-white bp-shadow-sm' : 'bg-white text-pitch hover:bg-pitch hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div key={selected} className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-filter-in">
        {items.map((p, idx) => (
          <ProjectCard key={p.id} project={p} wide={selected === 'All' && idx === 0} onOpenCaseStudy={setActive} />
        ))}
      </div>

      <CaseStudyModal project={active} onClose={() => setActive(null)} />
    </section>
  );
};
