import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ProtectedRoute from './components/ProtectedRoute';
import ToastNotification from './components/ToastNotification';

import {
  fallbackData,
  fetchAboutService,
  fetchSkillsService,
  fetchProjectsService,
  fetchCertificationsService,
  fetchContactInfoService,
  fetchResumeService
} from './services/api';

function App() {
  const [currentView, setCurrentView] = useState('public'); // 'public', 'login', 'dashboard'
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState(null);

  // Data states
  const [about, setAbout] = useState(fallbackData.about);
  const [skills, setSkills] = useState(fallbackData.skills);
  const [projects, setProjects] = useState(fallbackData.projects);
  const [certifications, setCertifications] = useState(fallbackData.certifications);
  const [contactInfo, setContactInfo] = useState(fallbackData.contactInfo);
  const [resume, setResume] = useState(fallbackData.resume);

  const loadAllData = async () => {
    try {
      const [aboutData, skillsData, projectsData, certsData, contactData, resumeData] = await Promise.all([
        fetchAboutService(),
        fetchSkillsService(),
        fetchProjectsService(),
        fetchCertificationsService(),
        fetchContactInfoService(),
        fetchResumeService()
      ]);

      setAbout(aboutData ?? fallbackData.about);
      setSkills(skillsData ?? fallbackData.skills);
      setProjects(projectsData ?? fallbackData.projects);
      setCertifications(certsData ?? fallbackData.certifications);
      setContactInfo(contactData ?? fallbackData.contactInfo);
      setResume(resumeData ?? fallbackData.resume);
    } catch (err) {
      console.error('Data load error:', err);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // ScrollSpy for Active Navbar Link
  useEffect(() => {
    if (currentView !== 'public') return;

    const sections = ['home', 'about', 'internships', 'skills', 'projects', 'certifications', 'resume', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const elem = document.getElementById(sections[i]);
        if (elem && elem.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleNavigateAdmin = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <Navbar
        activeSection={activeSection}
        onNavigateAdmin={handleNavigateAdmin}
        currentView={currentView}
      />

      {currentView === 'public' && (
        <HomePage
          about={about}
          skills={skills}
          projects={projects}
          certifications={certifications}
          contactInfo={contactInfo}
          resume={resume}
          showToast={showToast}
          onNavigateAdmin={handleNavigateAdmin}
        />
      )}

      {currentView === 'login' && (
        <AdminLoginPage
          onBackToPublic={() => handleNavigateAdmin('public')}
          onLoginSuccess={() => handleNavigateAdmin('dashboard')}
          showToast={showToast}
        />
      )}

      {currentView === 'dashboard' && (
        <ProtectedRoute onOpenLogin={() => handleNavigateAdmin('login')}>
          <AdminDashboardPage
            about={about}
            skills={skills}
            projects={projects}
            certifications={certifications}
            contactInfo={contactInfo}
            resume={resume}
            onRefresh={loadAllData}
            showToast={showToast}
          />
        </ProtectedRoute>
      )}

      <ToastNotification toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

export default App;
