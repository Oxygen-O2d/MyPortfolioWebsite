import React, { useState, useEffect } from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { FeaturedWork } from './FeaturedWork';
import { ExperienceSection } from './ExperienceSection';
import { EducationAndHonors } from './EducationAndHonors';
import { SkillsSection } from './SkillsSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { KineticMarquee } from '../../components/motion/KineticMarquee';

export interface EditionViewProps {
  isoWeek: number;
  onSwitchEdition: () => void;
  onOpenCommandPalette: () => void;
  requestedProjectId: string | null;
  onClearRequestedProject: () => void;
}

export const EditorialApp: React.FC<EditionViewProps> = ({
  isoWeek,
  onSwitchEdition,
  onOpenCommandPalette,
  requestedProjectId,
  onClearRequestedProject,
}) => {
  const [theme, setTheme] = useState<'paper' | 'ink'>('paper');

  useEffect(() => {
    const saved = window.localStorage.getItem('pt-portfolio-theme');
    if (saved === 'ink' || saved === 'paper') setTheme(saved);
  }, []);

  useEffect(() => {
    if (theme === 'ink') {
      document.documentElement.setAttribute('data-theme', 'ink');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    window.localStorage.setItem('pt-portfolio-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'ink' ? '#131210' : '#F6F4EF');
  }, [theme]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'paper' ? 'ink' : 'paper'))}
        isoWeek={isoWeek}
        onSwitchEdition={onSwitchEdition}
        onOpenCommandPalette={onOpenCommandPalette}
      />
      <main id="main-content">
        <Hero />
        <KineticMarquee edition="editorial" />
        <FeaturedWork
          requestedProjectId={requestedProjectId}
          onClearRequestedProject={onClearRequestedProject}
        />
        <ExperienceSection />
        <EducationAndHonors />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default EditorialApp;
