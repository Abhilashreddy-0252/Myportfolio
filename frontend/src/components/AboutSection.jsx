import React from 'react';
import { GraduationCap, Target, Heart, UserCheck, ExternalLink } from 'lucide-react';

const AboutSection = ({ about }) => {
  const summary = about?.professionalSummary || 'Final-year Information Technology student with hands-on experience in Python, Django, SQL, and full-stack web development. Passionate about software development and currently strengthening Data Structures and Algorithms. Eager to contribute to a dynamic software engineering team.';
  const objective = about?.careerObjective || 'To secure a challenging role as a Full Stack Developer, Frontend Developer, or Software Developer, where I can leverage my skills in Data Structures & Algorithms (DSA) to build impactful applications.';
  const educationList = (about?.education && about.education.length > 0) ? about.education : [
    {
      degree: 'B.Tech - Information Technology',
      institution: 'Teegala Krishna Reddy Engineering College',
      website: 'https://tkrec.ac.in/',
      cgpa: 'CGPA: 8.40 / 10',
      graduationYear: 'Expected Graduation: 2027',
      details: 'Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Web Technologies, Database Systems.'
    }
  ];
  const interests = about?.interests || ['Full Stack Web Development', 'Cybersecurity & Machine Learning', 'Data Structures & Algorithms', 'Cloud Technologies'];

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Background & Objectives</h2>
          <p className="section-subtitle">A brief overview of my educational background, professional summary, and career goals.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2rem' }}>
          {/* Professional Summary Card */}
          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <UserCheck size={24} color="var(--primary)" />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-main)' }}>Professional Summary</h3>
            </div>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              {summary}
            </p>
          </div>

          {/* Education Card */}
          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <GraduationCap size={24} color="var(--primary)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>Education</h3>
            </div>
            {educationList.map((edu, idx) => {
              const collegeUrl = edu.website || (edu.institution?.includes('Teegala') || edu.institution?.includes('College') ? 'https://tkrec.ac.in/' : null);
              return (
                <div key={idx} style={{ paddingBottom: idx !== educationList.length - 1 ? '1rem' : 0, marginBottom: idx !== educationList.length - 1 ? '1rem' : 0, borderBottom: idx !== educationList.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)' }}>{edu.degree}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 500, margin: '0.3rem 0' }}>
                    {collegeUrl ? (
                      <a 
                        href={collegeUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                        title="Visit Official College Website"
                      >
                        {edu.institution} <ExternalLink size={14} style={{ flexShrink: 0 }} />
                      </a>
                    ) : (
                      edu.institution
                    )}
                  </p>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-light)', margin: '0.4rem 0' }}>
                    <span>{edu.cgpa}</span>
                    <span>•</span>
                    <span>{edu.graduationYear}</span>
                  </div>
                  {edu.details && <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '0.4rem' }}>{edu.details}</p>}
                </div>
              );
            })}
          </div>

          {/* Career Objective & Personal Information */}
          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                  <Target size={20} color="var(--primary)" />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Career Objective</h4>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{objective}</p>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                  <Heart size={20} color="var(--primary)" />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Areas of Interest</h4>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {interests.map((interest, idx) => (
                    <span key={idx} className="badge" style={{ backgroundColor: 'var(--bg-alt)', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}>
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
