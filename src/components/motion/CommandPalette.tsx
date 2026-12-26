import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowUpRight,
  Layers,
  Copy,
  Check,
  Compass,
  FileDown,
} from 'lucide-react';
import { projectsData } from '../../data/projects';
import { profileData } from '../../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onOpenProject,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const jump = (id: string) => {
      onClose();
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
    };

    return [
      {
        id: 'nav-hero',
        group: 'Navigation',
        label: 'Top / Intro',
        hint: '00',
        keywords: 'home intro start top',
        icon: <Compass className="w-4 h-4" aria-hidden="true" />,
        run: () => jump('hero'),
      },
      {
        id: 'nav-work',
        group: 'Navigation',
        label: 'Projects',
        hint: '01',
        keywords: 'projects portfolio work rag',
        icon: <Compass className="w-4 h-4" aria-hidden="true" />,
        run: () => jump('work'),
      },
      {
        id: 'nav-exp',
        group: 'Navigation',
        label: 'Experience',
        hint: '02',
        keywords: 'forestallers gdg intern amazon',
        icon: <Compass className="w-4 h-4" aria-hidden="true" />,
        run: () => jump('experience'),
      },
      {
        id: 'nav-edu',
        group: 'Navigation',
        label: 'Education & Honors',
        hint: '03',
        keywords: 'cgpa 9.48 rank college gtu computer engineering hackathon',
        icon: <Compass className="w-4 h-4" aria-hidden="true" />,
        run: () => jump('education'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Skills',
        hint: '04',
        keywords: 'data manipulation transformation pipelines python sql pytorch',
        icon: <Compass className="w-4 h-4" aria-hidden="true" />,
        run: () => jump('skills'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact',
        hint: '05',
        keywords: 'email phone hire message',
        icon: <Compass className="w-4 h-4" aria-hidden="true" />,
        run: () => jump('contact'),
      },
      ...projectsData.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects' as const,
        label: `${p.index} — ${p.title}`,
        hint: p.category,
        keywords: `${p.title} ${p.shortTagline} ${p.techStack.join(' ')}`,
        icon: <Layers className="w-4 h-4" aria-hidden="true" />,
        run: () => {
          onClose();
          onOpenProject(p.id);
        },
      })),
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Résumé (PDF)',
        hint: 'PDF',
        keywords: 'resume cv pdf download',
        icon: <FileDown className="w-4 h-4" aria-hidden="true" />,
        run: () => {
          const link = document.createElement('a');
          link.href = profileData.socialLinks.resume;
          link.download = 'Pratham-Tailor-Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy Email — ${profileData.email}`,
        hint: copied ? 'Copied' : 'Copy',
        keywords: 'email mail contact copy',
        icon: copied ? (
          <Check className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Copy className="w-4 h-4" aria-hidden="true" />
        ),
        run: () => {
          navigator.clipboard.writeText(profileData.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 500);
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        hint: 'Link',
        keywords: 'github code repos oxygen-o2d',
        icon: <ArrowUpRight className="w-4 h-4" aria-hidden="true" />,
        run: () => {
          window.open(profileData.socialLinks.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'Link',
        keywords: 'linkedin profile network',
        icon: <ArrowUpRight className="w-4 h-4" aria-hidden="true" />,
        run: () => {
          window.open(profileData.socialLinks.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [copied, onClose, onOpenProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  // Save/restore focus and lock scroll
  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setActiveIdx(0);
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.style.overflow = 'unset';
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  // Keyboard navigation + focus trap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
        return;
      }
      if (e.key === 'Enter' && document.activeElement === inputRef.current) {
        e.preventDefault();
        filtered[activeIdx]?.run();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'input, button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onClose]);

  const groups = ['Navigation', 'Projects', 'Actions'] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick search and navigation"
          className="fixed inset-0 z-[9000] flex items-start justify-center pt-[12vh] px-4 bg-pitch/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="w-full max-w-xl overflow-hidden bg-white border-2 border-pitch bp-shadow-cobalt"
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b-2 border-pitch bg-blueprint/40">
              <Search className="w-4 h-4 shrink-0 text-cobalt" aria-hidden="true" />
              <label htmlFor="cmd-search-input" className="sr-only">
                Search sections, projects, or actions
              </label>
              <input
                id="cmd-search-input"
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open a project, or copy email..."
                className="w-full bg-transparent text-sm text-pitch placeholder-pitch/70 font-sans focus:outline-none"
              />
              <kbd className="hidden sm:inline-block px-2 py-0.5 font-mono text-xs border border-pitch bg-white text-pitch font-bold">
                ESC
              </kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-pitch/80">
                  No matching results.
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider text-cobalt font-bold">
                        {group}
                      </div>
                      {groupItems.map((item) => {
                        const globalIndex = filtered.indexOf(item);
                        const selected = globalIndex === activeIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIdx(globalIndex)}
                            onClick={item.run}
                            className={`w-full px-3 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                              selected
                                ? 'bg-cobalt text-white'
                                : 'text-pitch hover:bg-blueprint'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 text-sm font-medium min-w-0">
                              <span className="shrink-0">{item.icon}</span>
                              <span className="truncate">{item.label}</span>
                            </span>
                            <span
                              className={`shrink-0 font-mono text-xs uppercase tracking-wider ${
                                selected ? 'text-white' : 'text-pitch/75'
                              }`}
                            >
                              {item.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t-2 border-pitch bg-blueprint flex items-center justify-between font-mono text-xs text-pitch font-bold">
              <span>↑↓ Navigate · Enter Select</span>
              <span>Ctrl+K / ⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
