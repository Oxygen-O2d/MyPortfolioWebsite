import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';

interface NavbarProps {
  isoWeek: number;
  onSwitchEdition: () => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isoWeek,
  onSwitchEdition,
  onOpenCommandPalette,
}) => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: 'SYSTEMS', href: '#work' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'CREDENTIALS', href: '#education' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-pitch">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-3 whitespace-nowrap">
          <span className="w-9 h-9 bg-cobalt border-2 border-pitch text-white font-mono text-sm font-bold flex items-center justify-center">
            PT
          </span>
          <span className="font-display font-bold text-base uppercase tracking-tight text-pitch">
            Pratham Tailor
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-xs font-semibold tracking-wider text-pitch hover:text-cobalt transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex items-center px-2.5 py-2 border-2 border-pitch bg-white hover:bg-pitch hover:text-white text-pitch font-mono text-[10px] font-bold uppercase tracking-wider transition-colors"
            aria-label="Open command palette (Ctrl+K)"
            title="Quick jump & search (Ctrl+K / ⌘K)"
          >
            ⌘K
          </button>

          <button
            type="button"
            onClick={onSwitchEdition}
            className="hidden sm:inline-flex items-center px-2.5 py-2 border-2 border-pitch bg-blueprint hover:bg-cobalt hover:text-white text-pitch font-mono text-[10px] font-bold uppercase tracking-wider transition-colors"
            aria-label="Preview Editorial edition (Design A)"
            title={`Week ${isoWeek} rotates automatically every Monday (UTC). Click to preview Editorial edition.`}
          >
            W{String(isoWeek).padStart(2, '0')} · Editorial ⇄
          </button>

          <a
            href={profileData.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 bg-pitch text-white border-2 border-pitch hover:bg-cobalt hover:border-pitch font-mono text-xs font-bold uppercase transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 border-2 border-pitch bg-white text-pitch"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t-2 border-pitch px-4 py-4 space-y-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 font-mono text-xs font-bold text-pitch border-b border-pitch/20"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onSwitchEdition();
            }}
            className="w-full py-2 mt-2 border-2 border-pitch bg-blueprint font-mono text-xs font-bold uppercase text-pitch"
          >
            W{String(isoWeek).padStart(2, '0')} · Switch to Editorial ⇄
          </button>
        </div>
      )}
    </header>
  );
};
