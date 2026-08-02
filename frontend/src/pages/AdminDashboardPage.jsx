import React, { useState } from 'react';
import AdminSidebar from '../admin/AdminSidebar';
import OverviewTab from '../admin/OverviewTab';
import AboutManager from '../admin/AboutManager';
import SkillsManager from '../admin/SkillsManager';
import ProjectsManager from '../admin/ProjectsManager';
import CertsManager from '../admin/CertsManager';
import ResumeManager from '../admin/ResumeManager';
import ContactManager from '../admin/ContactManager';
import MessagesManager from '../admin/MessagesManager';
import SettingsManager from '../admin/SettingsManager';

const AdminDashboardPage = ({ about, skills, projects, certifications, contactInfo, resume, onRefresh, showToast }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab skills={skills} projects={projects} certifications={certifications} resume={resume} showToast={showToast} />;
      case 'about':
        return <AboutManager about={about} onRefresh={onRefresh} showToast={showToast} />;
      case 'skills':
        return <SkillsManager skills={skills} onRefresh={onRefresh} showToast={showToast} />;
      case 'projects':
        return <ProjectsManager projects={projects} onRefresh={onRefresh} showToast={showToast} />;
      case 'certifications':
        return <CertsManager certifications={certifications} onRefresh={onRefresh} showToast={showToast} />;
      case 'resume':
        return <ResumeManager resume={resume} onRefresh={onRefresh} showToast={showToast} />;
      case 'contact':
        return <ContactManager contactInfo={contactInfo} onRefresh={onRefresh} showToast={showToast} />;
      case 'messages':
        return <MessagesManager showToast={showToast} />;
      case 'settings':
        return <SettingsManager showToast={showToast} />;
      default:
        return <OverviewTab skills={skills} projects={projects} certifications={certifications} resume={resume} showToast={showToast} />;
    }
  };

  return (
    <div className="container section" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)', minHeight: '90vh' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem', alignItems: 'start' }}>
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div>{renderTabContent()}</div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
