import React from 'react';
import {
  LayoutDashboard,
  User,
  Cpu,
  FolderGit2,
  Award,
  FileText,
  PhoneCall,
  Mail,
  Settings,
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const menuItems = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'about', label: 'About Management', icon: User },
  { id: 'skills', label: 'Skills Management', icon: Cpu },
  { id: 'projects', label: 'Projects Management', icon: FolderGit2 },
  { id: 'certifications', label: 'Certifications Management', icon: Award },
  { id: 'resume', label: 'Resume Management', icon: FileText },
  { id: 'contact', label: 'Contact Info Management', icon: PhoneCall },
  { id: 'messages', label: 'Messages Inbox', icon: Mail },
  { id: 'settings', label: 'Profile Settings', icon: Settings }
];

const AdminSidebar = ({ activeTab, setActiveTab }) => {
  const { logout } = useAuth();

  return (
    <aside
      className="card"
      style={{
        padding: '1.25rem',
        height: '100%',
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
      }}
    >
      <div style={{ paddingBottom: '1rem', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary)' }}>
          Admin Panel
        </h3>
        <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Portfolio Management System</p>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: 1 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`btn btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}
              style={{
                justifyContent: 'flex-start',
                width: '100%',
                padding: '0.65rem 0.9rem',
                fontSize: '0.9rem'
              }}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <button
          onClick={logout}
          className="btn btn-secondary btn-sm"
          style={{ width: '100%', justifyContent: 'flex-start', color: '#ef4444' }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
