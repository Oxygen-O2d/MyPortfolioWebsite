import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedWork } from './components/FeaturedWork';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationAndHonors } from './components/EducationAndHonors';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#08090d] text-slate-100 bg-grid-pattern selection:bg-emerald-500 selection:text-black">
      <Navbar />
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

export default App;
