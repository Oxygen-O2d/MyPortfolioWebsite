import React, { useEffect } from 'react';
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

export const BlueprintApp: React.FC<EditionViewProps> = ({
  isoWeek,
  onSwitchEdition,
  onOpenCommandPalette,
  requestedProjectId,
  onClearRequestedProject,
}) => {
  useEffect(() => {
    document.documentElement.removeAttribute('data-theme');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#EBF0F4');
  }, []);

  return (
    <div className="min-h-screen bp-grid text-pitch">
      <Navbar
        isoWeek={isoWeek}
        onSwitchEdition={onSwitchEdition}
        onOpenCommandPalette={onOpenCommandPalette}
      />
      <main id="main-content">
        <Hero />
        <KineticMarquee edition="blueprint" />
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

export default BlueprintApp;
