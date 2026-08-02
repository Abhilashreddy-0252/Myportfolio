import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const Footer = ({ onNavigateAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: '#0f172a', color: '#94a3b8', padding: '3.5rem 0 2rem 0', borderTop: '1px solid #1e293b' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem', marginBottom: '2.5rem' }}>
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              Abhilash Reddy Gurrala
            </h4>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#94a3b8', maxWidth: '300px' }}>
              Final-year Information Technology student, Full Stack Developer, and Machine Learning enthusiast.
            </p>
          </div>

          <div>
            <h5 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem' }}>Quick Links</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
              <li><a href="#about" style={{ color: '#94a3b8' }}>About Me</a></li>
              <li><a href="#skills" style={{ color: '#94a3b8' }}>Skills & Stack</a></li>
              <li><a href="#projects" style={{ color: '#94a3b8' }}>Projects</a></li>
              <li><a href="#certifications" style={{ color: '#94a3b8' }}>Certifications</a></li>
              <li><a href="#resume" style={{ color: '#94a3b8' }}>Resume Preview</a></li>
            </ul>
          </div>

          <div>
            <h5 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem' }}>Administration</h5>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1rem' }}>
              Secure area to manage portfolio data, projects, resume, and contact inquiries.
            </p>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => onNavigateAdmin('login')}
              style={{ color: '#60a5fa', borderColor: '#2563eb' }}
            >
              Admin Dashboard Login
            </button>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', fontSize: '0.85rem' }}>
          <p>© {new Date().getFullYear()} Abhilash Reddy Gurrala. All rights reserved.</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a href="https://github.com/Abhilashreddy-0252" target="_blank" rel="noreferrer" style={{ color: '#94a3b8' }}><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/abhilash-reddy-gurrala" target="_blank" rel="noreferrer" style={{ color: '#94a3b8' }}><Linkedin size={18} /></a>
            <a href="mailto:abhilashreddyit09@gmail.com" style={{ color: '#94a3b8' }}><Mail size={18} /></a>
            <button
              onClick={scrollToTop}
              style={{ background: '#1e293b', border: 'none', color: '#ffffff', width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '1rem' }}
              title="Back to Top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
