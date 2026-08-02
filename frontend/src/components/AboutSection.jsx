import React from 'react';
import { GraduationCap, Briefcase, Target, Heart, UserCheck, BookOpen, ExternalLink } from 'lucide-react';

const AboutSection = ({ about }) => {
  const summary = about?.professionalSummary || 'Final-year Information Technology student with hands-on experience in Python, Django, SQL, and full-stack web development. Passionate about software development and currently strengthening Data Structures and Algorithms. Eager to contribute to a dynamic software engineering team.';
  const objective = about?.careerObjective || 'To secure a challenging software engineering position where I can apply my programming skills in Java, Python, and Full Stack Web Development to deliver high-quality scalable software.';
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
  const internship = (about?.internship && about.internship.organization) ? about.internship : {
    role: 'Full Stack Web Development with AI Tools Training',
    organization: 'Edunet Foundation & TASKAI',
    website: 'https://edunetfoundation.org/',
    duration: '6-Week Internship Training',
    description: 'Completed a 6-week Full Stack Web Development with AI Tools training program covering Python, Django, HTML, CSS, SQL, Git, and AI-assisted development.',
    skillsLearned: ['Python', 'Django', 'HTML5', 'CSS3', 'SQL', 'Git', 'AI Tools']
  };
  const interests = about?.interests || ['Full Stack Web Development', 'Cybersecurity & Machine Learning', 'Data Structures & Algorithms', 'Cloud Technologies'];

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Background & Objectives</h2>
          <p className="section-subtitle">A brief overview of my educational background, internship experience, and professional summary.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {/* Professional Summary Card */}
          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <UserCheck size={24} color="var(--primary)" />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a' }}>Professional Summary</h3>
            </div>
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.7 }}>
              {summary}
            </p>
          </div>

          {/* Education Card */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <GraduationCap size={24} color="var(--primary)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a' }}>Education</h3>
            </div>
            {educationList.map((edu, idx) => {
              const collegeUrl = edu.website || (edu.institution?.includes('Teegala') || edu.institution?.includes('College') ? 'https://tkrec.ac.in/' : null);
              return (
                <div key={idx} style={{ paddingBottom: idx !== educationList.length - 1 ? '1rem' : 0, marginBottom: idx !== educationList.length - 1 ? '1rem' : 0, borderBottom: idx !== educationList.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#0f172a' }}>{edu.degree}</h4>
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
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: '#64748b', margin: '0.4rem 0' }}>
                    <span>{edu.cgpa}</span>
                    <span>•</span>
                    <span>{edu.graduationYear}</span>
                  </div>
                  {edu.details && <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.4rem' }}>{edu.details}</p>}
                </div>
              );
            })}
          </div>

          {/* Internship Experience Card */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <Briefcase size={24} color="var(--primary)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a' }}>Internship Experience</h3>
            </div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#0f172a' }}>{internship.role}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 500, margin: '0.3rem 0' }}>
              {internship.website || internship.organization?.includes('Edunet') ? (
                <a 
                  href={internship.website || 'https://edunetfoundation.org/'} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  title="Visit Official Edunet Foundation Website"
                >
                  {internship.organization} <ExternalLink size={14} style={{ flexShrink: 0 }} />
                </a>
              ) : (
                internship.organization
              )}
            </p>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '0.3rem 0 0.75rem 0' }}>{internship.duration}</p>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
              {internship.description}
            </p>
            {internship.skillsLearned && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {internship.skillsLearned.map((sk, i) => (
                  <span key={i} className="badge badge-blue">{sk}</span>
                ))}
              </div>
            )}
          </div>

          {/* Career Objective & Personal Information */}
          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                  <Target size={20} color="var(--primary)" />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>Career Objective</h4>
                </div>
                <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.6 }}>{objective}</p>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                  <Heart size={20} color="var(--primary)" />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>Areas of Interest</h4>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {interests.map((interest, idx) => (
                    <span key={idx} className="badge" style={{ backgroundColor: 'var(--bg-alt)', color: '#0f172a', border: '1px solid var(--border-color)' }}>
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
