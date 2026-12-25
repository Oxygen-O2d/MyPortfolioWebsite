import React, { useState, useEffect } from 'react';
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

export const EditorialApp: React.FC<EditionViewProps> = ({ isoWeek, onSwitchEdition }) => {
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
      />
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

export default EditorialApp;
