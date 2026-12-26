import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="mt-10 bg-pitch text-white border-t-2 border-pitch py-6 px-4 sm:px-8">
    <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-xs font-bold uppercase">
      <span>Pratham Tailor · B.E. Computer Engineering (GTU) · 2026</span>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="px-3.5 py-1.5 bg-cobalt text-white border-2 border-white inline-flex items-center gap-1.5 hover:bg-white hover:text-pitch transition-colors"
      >
        <span>Back to top</span>
        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  </footer>
);
