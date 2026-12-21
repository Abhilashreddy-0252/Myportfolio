import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import InternshipsSection from '../components/InternshipsSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import CertsSection from '../components/CertsSection';
import ResumeSection from '../components/ResumeSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const HomePage = ({ about, skills, projects, certifications, contactInfo, resume, showToast, onNavigateAdmin }) => {
  return (
    <main>
      <HeroSection about={about} contactInfo={contactInfo} />
      <AboutSection about={about} />
      <InternshipsSection about={about} />
      <SkillsSection skills={skills} />
      <ProjectsSection projects={projects} />
      <CertsSection certifications={certifications} />
      <ResumeSection resume={resume} />
      <ContactSection contactInfo={contactInfo} showToast={showToast} />
      <Footer onNavigateAdmin={onNavigateAdmin} />
    </main>
  );
};

export default HomePage;
