import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowUpRight,
  Layers,
  Copy,
  Check,
  Repeat,
  Compass,
  SunMoon,
} from 'lucide-react';
import { projectsData } from '../../data/projects';
import { profileData } from '../../data/profile';
import { PortfolioEdition } from '../../utils/weeklyEdition';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  edition: PortfolioEdition;
  isoWeek: number;
  onSwitchEdition: () => void;
  onOpenProject: (projectId: string) => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Case Studies' | 'Actions';
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  edition,
  isoWeek,
  onSwitchEdition,
  onOpenProject,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isEditorial = edition === 'editorial';

  const items = useMemo<PaletteItem[]>(() => {
    const jump = (id: string) => {
      onClose();
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
    };

    return [
      // Navigation
      {
        id: 'nav-hero',
        group: 'Navigation',
        label: 'Top / Hero',
        hint: '00',
        keywords: 'home intro start top forestallers',
        icon: <Compass className="w-3.5 h-3.5" />,
        run: () => jump('hero'),
      },
      {
        id: 'nav-work',
        group: 'Navigation',
        label: 'Selected Work & Case Studies',
        hint: '01',
        keywords: 'projects portfolio systems rag',
        icon: <Compass className="w-3.5 h-3.5" />,
        run: () => jump('work'),
      },
      {
        id: 'nav-exp',
        group: 'Navigation',
        label: 'Experience & Leadership',
        hint: '02',
        keywords: 'forestallers gdg intern amazon',
        icon: <Compass className="w-3.5 h-3.5" />,
        run: () => jump('experience'),
      },
      {
        id: 'nav-edu',
        group: 'Navigation',
        label: 'Education, Honors & Certifications',
        hint: '03',
        keywords: 'cgpa 9.48 rank college amazon hackathon',
        icon: <Compass className="w-3.5 h-3.5" />,
        run: () => jump('education'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Skills & Data Transformation',
        hint: '04',
        keywords: 'data manipulation transformation pipelines python sql pytorch',
        icon: <Compass className="w-3.5 h-3.5" />,
        run: () => jump('skills'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact & Direct Form',
        hint: '05',
        keywords: 'email phone hire message',
        icon: <Compass className="w-3.5 h-3.5" />,
        run: () => jump('contact'),
      },
      // Case Studies
      ...projectsData.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Case Studies' as const,
        label: `${p.index} — ${p.title}`,
        hint: p.category,
        keywords: `${p.title} ${p.shortTagline} ${p.techStack.join(' ')}`,
        icon: <Layers className="w-3.5 h-3.5" />,
        run: () => {
          onClose();
          onOpenProject(p.id);
        },
      })),
      // Actions
      {
        id: 'act-edition',
        group: 'Actions',
        label:
          edition === 'editorial'
            ? `Switch to Blueprint Edition (W${String(isoWeek).padStart(2, '0')})`
            : `Switch to Editorial Edition (W${String(isoWeek).padStart(2, '0')})`,
        hint: 'Swap',
        keywords: 'design theme edition rotate weekly blueprint editorial',
        icon: <Repeat className="w-3.5 h-3.5" />,
        run: () => {
          onClose();
          onSwitchEdition();
        },
      },
      ...(isEditorial
        ? [
            {
              id: 'act-paper-ink',
              group: 'Actions' as const,
              label: 'Toggle Paper / Ink Dark Mode',
              hint: 'Theme',
              keywords: 'dark light theme paper ink mode',
              icon: <SunMoon className="w-3.5 h-3.5" />,
              run: () => {
                const current = document.documentElement.getAttribute('data-theme');
                const next = current === 'ink' ? 'paper' : 'ink';
                if (next === 'ink') document.documentElement.setAttribute('data-theme', 'ink');
                else document.documentElement.removeAttribute('data-theme');
                window.localStorage.setItem('pt-portfolio-theme', next);
                onClose();
              },
            },
          ]
        : []),
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy Email — ${profileData.email}`,
        hint: copied ? 'Copied' : 'Copy',
        keywords: 'email mail contact copy',
        icon: copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />,
        run: () => {
          navigator.clipboard.writeText(profileData.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 550);
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        hint: '↗',
        keywords: 'github code repos oxygen-o2d',
        icon: <ArrowUpRight className="w-3.5 h-3.5" />,
        run: () => {
          window.open(profileData.socialLinks.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: '↗',
        keywords: 'linkedin profile network',
        icon: <ArrowUpRight className="w-3.5 h-3.5" />,
        run: () => {
          window.open(profileData.socialLinks.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [edition, isoWeek, isEditorial, copied, onClose, onSwitchEdition, onOpenProject]);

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

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        filtered[activeIdx]?.run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onClose]);

  const groups = ['Navigation', 'Case Studies', 'Actions'] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          className={`fixed inset-0 z-[9000] flex items-start justify-center pt-[12vh] px-4 ${
            isEditorial ? 'bg-ink/45 backdrop-blur-[2px]' : 'bg-pitch/70'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
        >
          <motion.div
            className={`w-full max-w-xl overflow-hidden ${
              isEditorial
                ? 'bg-paper border border-ink shadow-2xl'
                : 'bg-white border-2 border-pitch bp-shadow-cobalt'
            }`}
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div
              className={`flex items-center gap-3 px-4 py-3.5 border-b ${
                isEditorial ? 'border-rule bg-sheet' : 'border-b-2 border-pitch bg-blueprint/40'
              }`}
            >
              <Search
                className={`w-4 h-4 shrink-0 ${
                  isEditorial ? 'text-vermilion' : 'text-cobalt'
                }`}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open case study, or swap edition..."
                className={`w-full bg-transparent text-sm focus:outline-none ${
                  isEditorial
                    ? 'text-ink placeholder-muted'
                    : 'text-pitch placeholder-pitch/50 font-mono text-xs'
                }`}
              />
              <kbd
                className={`hidden sm:inline-block px-1.5 py-0.5 font-mono text-[10px] ${
                  isEditorial
                    ? 'border border-rule text-muted'
                    : 'border border-pitch bg-white text-pitch font-bold'
                }`}
              >
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-muted">
                  No matching commands.
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div
                        className={`px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                          isEditorial ? 'text-muted' : 'text-cobalt font-bold'
                        }`}
                      >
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
                                ? isEditorial
                                  ? 'bg-ink text-paper'
                                  : 'bg-cobalt text-white'
                                : isEditorial
                                  ? 'text-ink hover:bg-linen'
                                  : 'text-pitch hover:bg-blueprint'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 text-sm font-medium min-w-0">
                              <span className="shrink-0 opacity-80">{item.icon}</span>
                              <span className="truncate">{item.label}</span>
                            </span>
                            <span
                              className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                                selected ? 'opacity-90' : 'opacity-55'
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

            {/* Footer Hints */}
            <div
              className={`px-4 py-2 border-t flex items-center justify-between font-mono text-[10px] ${
                isEditorial
                  ? 'border-rule bg-linen/50 text-muted'
                  : 'border-t-2 border-pitch bg-blueprint text-pitch font-bold'
              }`}
            >
              <span>↑↓ Navigate · ↵ Select</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
