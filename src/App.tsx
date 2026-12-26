import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollHUD } from './components/motion/ScrollHUD';
import { CommandPalette } from './components/motion/CommandPalette';
import { KineticMarquee } from './components/motion/KineticMarquee';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedWork } from './components/FeaturedWork';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationAndHonors } from './components/EducationAndHonors';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [requestedProjectId, setRequestedProjectId] = useState<string | null>(null);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleOpenProjectFromPalette = (projectId: string) => {
    setRequestedProjectId(projectId);
    requestAnimationFrame(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bp-grid text-pitch">
        <ScrollHUD />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 z-[100] px-4 py-2 bg-pitch text-white border-2 border-white font-mono text-xs font-bold uppercase"
        >
          Skip to main content
        </a>

        <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />

        <main id="main-content">
          <Hero />
          <KineticMarquee />
          <FeaturedWork
            requestedProjectId={requestedProjectId}
            onClearRequestedProject={() => setRequestedProjectId(null)}
          />
          <ExperienceSection />
          <EducationAndHonors />
          <SkillsSection />
          <ContactSection />
        </main>

        <Footer />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenProject={handleOpenProjectFromPalette}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
