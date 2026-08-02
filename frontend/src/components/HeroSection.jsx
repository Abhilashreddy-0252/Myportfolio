import React from 'react';
import { Download, Mail, Github, Linkedin, Phone, ArrowDown } from 'lucide-react';

const HeroSection = ({ about, contactInfo }) => {
  const name = about?.fullName || 'Abhilash Reddy Gurrala';
  const title = about?.title || 'Full Stack Developer & IT Student';
  const shortBio = about?.shortBio || 'Final-year Information Technology student passionate about software engineering, full stack web development, and machine learning.';

  const handleScrollToContact = () => {
    const elem = document.querySelector('#contact');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    const elem = document.querySelector('#resume');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="section" style={{ paddingTop: 'calc(var(--nav-height) + 3rem)', minHeight: '88vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <span className="badge badge-blue" style={{ marginBottom: '1rem' }}>
              Available for Software Engineering Roles
            </span>
            <h1 style={{ fontSize: '2.75rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2, marginBottom: '1rem' }}>
              Hi, I'm <span style={{ color: 'var(--primary)' }}>{name}</span>
            </h1>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#475569', marginBottom: '1.25rem' }}>
              {title}
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#64748b', marginBottom: '2rem', maxWidth: '580px', lineHeight: 1.7 }}>
              {shortBio}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              <button className="btn btn-primary" onClick={handleScrollToContact}>
                <Mail size={18} /> Hire Me
              </button>
              <button className="btn btn-secondary" onClick={handleDownloadResume}>
                <Download size={18} /> Download Resume
              </button>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#94a3b8' }}>Connect:</span>
              <a
                href={contactInfo?.linkedin || 'https://www.linkedin.com/in/abhilash-reddy-gurrala'}
                target="_blank"
                rel="noreferrer"
                style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a' }}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={contactInfo?.github || 'https://github.com/Abhilashreddy-0252'}
                target="_blank"
                rel="noreferrer"
                style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a' }}
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={`mailto:${contactInfo?.email || 'abhilashreddyit09@gmail.com'}`}
                style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a' }}
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href={`tel:${contactInfo?.phone || '+919951815137'}`}
                style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a' }}
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Profile Avatar Box */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '360px' }}>
              <div
                className="card"
                style={{
                  padding: '1.5rem',
                  textAlign: 'center',
                  background: 'linear-gradient(145deg, #ffffff, #f8fafc)',
                  border: '2px solid var(--primary-border)',
                  boxShadow: 'var(--shadow-lg)'
                }}
              >
                <div
                  style={{
                    width: '180px',
                    height: '180px',
                    margin: '0 auto 1.5rem auto',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-light)',
                    border: '4px solid var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    color: 'var(--primary)',
                    overflow: 'hidden'
                  }}
                >
                  {about?.profileImage || '/assets/profile.jpg' ? (
                    <img src={about?.profileImage || '/assets/profile.jpg'} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    'ARG'
                  )}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>{name}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600, marginTop: '0.2rem' }}>B.Tech IT (2023 - 2027)</p>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>Teegala Krishna Reddy Engineering College</p>
                
                <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.85rem' }}>
                  <div>
                    <span style={{ color: '#94a3b8', display: 'block' }}>CGPA</span>
                    <strong style={{ color: '#0f172a' }}>8.40 / 10</strong>
                  </div>
                  <div>
                    <span style={{ color: '#94a3b8', display: 'block' }}>Location</span>
                    <strong style={{ color: '#0f172a' }}>Telangana, IN</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
