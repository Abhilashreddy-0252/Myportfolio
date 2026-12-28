import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, LogOut, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ activeSection, onNavigateAdmin, currentView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const { isAuthenticated, logout } = useAuth();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark') setTheme('dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', next);
    setTheme(next);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Internships', href: '#internships' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Resume', href: '#resume' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (currentView === 'admin') {
      onNavigateAdmin('public');
      setTimeout(() => {
        const elem = document.querySelector(href);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const elem = document.querySelector(href);
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}>
          <div className="nav-logo-icon">AR</div>
          <span>Abhilash Reddy</span>
        </a>

        <ul className={`nav-menu ${mobileOpen ? 'open' : ''}`}>
          {currentView === 'public' && navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`nav-link ${activeSection === item.href.substring(1) ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}

          {currentView === 'admin' ? (
            <>
              <li>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => onNavigateAdmin('public')}
                >
                  View Website
                </button>
              </li>
              <li>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={logout}
                  style={{ color: '#ef4444' }}
                >
                  <LogOut size={16} /> Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              {isAuthenticated ? (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => onNavigateAdmin('dashboard')}
                >
                  <Shield size={16} /> Dashboard
                </button>
              ) : (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigateAdmin('login')}
                >
                  <Shield size={16} /> Admin Login
                </button>
              )}
            </li>
          )}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            onClick={toggleTheme}
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.45rem', borderRadius: 'var(--radius-full)' }}
            aria-label="Toggle theme"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button className="nav-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
