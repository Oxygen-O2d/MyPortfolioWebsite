import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';

interface NavbarProps {
  theme: 'paper' | 'ink';
  onToggleTheme: () => void;
  isoWeek: number;
  onSwitchEdition: () => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  isoWeek,
  onSwitchEdition,
  onOpenCommandPalette,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const navLinks = [
    { index: "01", label: "Work", href: "#work" },
    { index: "02", label: "Experience", href: "#experience" },
    { index: "03", label: "Credentials", href: "#education" },
    { index: "04", label: "Skills", href: "#skills" },
    { index: "05", label: "Contact", href: "#contact" }
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 z-[100] px-4 py-2 bg-ink text-paper text-xs font-mono uppercase tracking-wider"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-paper/95 backdrop-blur-sm border-rule'
            : 'bg-paper border-rule/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Editorial Wordmark */}
          <a
            href="#hero"
            className="flex items-baseline gap-2.5 group whitespace-nowrap"
            aria-label="Pratham Tailor Home"
          >
            <span className="font-editorial text-2xl tracking-tight text-ink leading-none">
              P. <span className="italic text-vermilion">Tailor</span>
            </span>
            <span className="hidden lg:inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              / Systems &amp; AI Dossier
            </span>
          </a>

          {/* Flat Index Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-baseline gap-1.5 text-xs text-graphite hover:text-ink transition-colors"
              >
                <span className="font-mono text-[10px] text-muted group-hover:text-vermilion transition-colors">
                  {link.index}
                </span>
                <span className="font-medium tracking-tight">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Utility Strip */}
          <div className="flex items-center gap-2 sm:gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-rule hover:border-ink text-[10px] font-mono uppercase tracking-[0.1em] text-graphite hover:text-ink transition-colors"
              aria-label="Open command palette (Ctrl+K)"
              title="Quick jump & search (Ctrl+K / ⌘K)"
            >
              <span>⌘K</span>
            </button>

            <button
              type="button"
              onClick={onSwitchEdition}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 border border-rule hover:border-vermilion text-[10px] font-mono uppercase tracking-[0.1em] text-muted hover:text-vermilion transition-colors"
              aria-label="Preview Blueprint edition (Design C)"
              title={`Week ${isoWeek} rotates automatically every Monday (UTC). Click to preview Blueprint edition.`}
            >
              <span>W{String(isoWeek).padStart(2, '0')} · Blueprint ⇄</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="px-2.5 py-1.5 border border-rule hover:border-ink text-[10px] font-mono uppercase tracking-[0.12em] text-graphite hover:text-ink transition-colors"
              aria-label={`Switch to ${theme === 'paper' ? 'dark ink' : 'light paper'} mode`}
              title="Toggle Paper / Ink theme"
            >
              {theme === 'paper' ? 'Paper / Ink' : 'Ink / Paper'}
            </button>

            <a
              href={profileData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 bg-ink text-paper hover:bg-vermilion text-[11px] font-mono uppercase tracking-[0.08em] transition-colors"
              aria-label="Open GitHub Profile"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 border border-rule text-ink hover:border-ink transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileMenuOpen ? 'close' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="flex items-center justify-center"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              key="editorial-mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden bg-paper border-b border-rule"
            >
              <div className="px-5 py-5">
                <nav className="flex flex-col divide-y divide-rule" aria-label="Mobile Navigation">
                  {navLinks.map((link, idx) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{
                        duration: 0.2,
                        delay: idx * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-3 flex items-center justify-between text-sm text-ink hover:text-vermilion transition-colors"
                    >
                      <span className="font-medium">{link.label}</span>
                      <span className="font-mono text-xs text-muted">{link.index}</span>
                    </motion.a>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: navLinks.length * 0.035 }}
                    className="pt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider"
                  >
                    <div className="flex items-center gap-4">
                      <a
                        href={profileData.socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline underline-offset-4"
                      >
                        GitHub ↗
                      </a>
                      <a
                        href={profileData.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline underline-offset-4"
                      >
                        LinkedIn ↗
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onSwitchEdition();
                      }}
                      className="px-2.5 py-1 border border-rule text-[10px] text-vermilion"
                    >
                      W{String(isoWeek).padStart(2, '0')} · Blueprint ⇄
                    </button>
                  </motion.div>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
