import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { FeaturedWork } from './FeaturedWork';
import { ExperienceSection } from './ExperienceSection';
import { EducationAndHonors } from './EducationAndHonors';
import { SkillsSection } from './SkillsSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

export interface EditionViewProps {
  isoWeek: number;
  onSwitchEdition: () => void;
}

export const BlueprintApp: React.FC<EditionViewProps> = ({ isoWeek, onSwitchEdition }) => {
  useEffect(() => {
    document.documentElement.removeAttribute('data-theme');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#EBF0F4');
  }, []);

  return (
    <div className="min-h-screen bp-grid text-pitch">
      <Navbar isoWeek={isoWeek} onSwitchEdition={onSwitchEdition} />
      <main id="main-content">
        <Hero />
        <FeaturedWork />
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
