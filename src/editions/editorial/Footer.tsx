import React from 'react';
import { ArrowUp } from 'lucide-react';
import { profileData } from '../../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-rule bg-linen/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-editorial text-xl text-ink">
            Pratham <span className="italic text-vermilion">Tailor</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            © 2026 · {profileData.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted hidden md:inline">
            Set in Instrument Serif, Inter &amp; IBM Plex Mono
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink hover:text-vermilion transition-colors"
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
