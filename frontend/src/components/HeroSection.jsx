import React, { useState, useEffect } from 'react';
import { Download, Mail, Github, Linkedin, Phone, X } from 'lucide-react';

const HeroSection = ({ about, contactInfo }) => {
  const name = about?.fullName || 'Abhilash Reddy Gurrala';
  const title = about?.title || 'Full Stack Developer & IT Student';
  const shortBio = about?.shortBio || 'Final-year Information Technology student passionate about software engineering, full stack web development, and machine learning.';
  const profileImg = about?.profileImage || '/assets/profile.jpg';
  const [showFullImage, setShowFullImage] = useState(false);

  useEffect(() => {
    if (!showFullImage) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowFullImage(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showFullImage]);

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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <span className="badge badge-blue" style={{ marginBottom: '1rem' }}>
              Available for Software Engineering Roles
            </span>
            <h1 style={{ fontSize: '2.75rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.2, marginBottom: '1rem' }}>
              Hi, I'm <span style={{ color: 'var(--primary)' }}>{name}</span>
            </h1>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              {title}
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-light)', marginBottom: '2rem', maxWidth: '580px', lineHeight: 1.7 }}>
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
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-light)' }}>Connect:</span>
              <a
                href={contactInfo?.linkedin || 'https://www.linkedin.com/in/abhilash-reddy-gurrala'}
                target="_blank"
                rel="noreferrer"
                style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={contactInfo?.github || 'https://github.com/Abhilashreddy-0252'}
                target="_blank"
                rel="noreferrer"
                style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={`mailto:${contactInfo?.email || 'abhilashreddyit09@gmail.com'}`}
                style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href={`tel:${contactInfo?.phone || '+919951815137'}`}
                style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}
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
                  background: 'linear-gradient(145deg, var(--bg-surface), var(--bg-main))',
                  border: '2px solid var(--primary-border)',
                  boxShadow: 'var(--shadow-lg)'
                }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setShowFullImage(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setShowFullImage(true);
                    }
                  }}
                  title="Click to view full screen"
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
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.04)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {profileImg ? (
                    <img src={profileImg} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    'ARG'
                  )}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>{name}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600, marginTop: '0.2rem' }}>B.Tech IT (2023 - 2027)</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>Teegala Krishna Reddy Engineering College</p>
                
                <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.85rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-light)', display: 'block' }}>CGPA</span>
                    <strong style={{ color: 'var(--text-main)' }}>8.40 / 10</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-light)', display: 'block' }}>Location</span>
                    <strong style={{ color: 'var(--text-main)' }}>Telangana, IN</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Profile Image Modal */}
      {showFullImage && (
        <div
          className="modal-backdrop"
          onClick={() => setShowFullImage(false)}
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.88)', padding: '1.5rem', zIndex: 2500 }}
        >
          <button
            onClick={() => setShowFullImage(false)}
            aria-label="Close full screen image"
            style={{
              position: 'fixed',
              top: '1.25rem',
              right: '1.25rem',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 2600
            }}
          >
            <X size={22} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '92vw', maxHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}
          >
            <img
              src={profileImg}
              alt={name}
              style={{
                maxWidth: '90vw',
                maxHeight: '84vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius-lg)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
              }}
            />
            <span style={{ color: 'rgba(255, 255, 255, 0.88)', fontSize: '0.95rem', fontWeight: 600 }}>
              {name}
            </span>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
