import React from 'react';
import { Briefcase, Calendar, ExternalLink } from 'lucide-react';

const InternshipsSection = ({ about }) => {
  const internshipsList = (about?.internships && about.internships.length > 0)
    ? about.internships
    : (about?.internship ? [about.internship] : [
        {
          role: 'Web Development Intern',
          organization: 'DRDO — Research Centre Imarat (RCI)',
          website: 'https://www.drdo.gov.in/',
          duration: 'Internship',
          description: 'Worked on web development using Python, Flask, SQL, and modern frontend technologies to build secure, responsive, and data-driven web applications. Contributed to backend REST APIs, database schema design, and UI development.',
          skillsLearned: ['Python', 'Flask', 'SQL', 'HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Database Design', 'Git', 'Web Security']
        },
        {
          role: 'Full Stack Web Development with AI Tools Intern',
          organization: 'Edunet Foundation & TASKAI',
          website: 'https://edunetfoundation.org/',
          duration: '6-Week Internship Training',
          description: 'Completed a 6-week Full Stack Web Development with AI Tools training program covering Python, Django, HTML, CSS, SQL, Git, and AI-assisted development.',
          skillsLearned: ['Python', 'Django', 'HTML5', 'CSS3', 'SQL', 'Git', 'AI Development']
        },
        {
          role: 'Web Development Intern',
          organization: 'Apex Technologies',
          website: '',
          duration: '3 Months',
          description: 'Learned MERN stack and web application building. Gained hands-on experience in developing dynamic web applications.',
          skillsLearned: ['HTML5', 'CSS3', 'JavaScript', 'MERN Stack', 'Git', 'GitHub']
        }
      ]);

  return (
    <section id="internships" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Practical Experience</span>
          <h2 className="section-title">Internships & Training</h2>
          <p className="section-subtitle">Hands-on industry and research internship experience building real-world web applications and systems.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.75rem' }}>
          {internshipsList.map((intern, idx) => {
            const orgUrl = intern.website || (intern.organization?.toLowerCase().includes('edunet') ? 'https://edunetfoundation.org/' : intern.organization?.toLowerCase().includes('drdo') ? 'https://www.drdo.gov.in/' : null);
            return (
              <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Briefcase size={22} />
                  </div>
                  {intern.duration && (
                    <span className="badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
                      <Calendar size={13} color="var(--primary)" /> {intern.duration}
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem', lineHeight: 1.35 }}>
                  {intern.role}
                </h3>

                <p style={{ fontSize: '0.92rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.9rem' }}>
                  {orgUrl ? (
                    <a
                      href={orgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                      title={`Visit Official ${intern.organization} Website`}
                    >
                      {intern.organization} <ExternalLink size={14} style={{ flexShrink: 0 }} />
                    </a>
                  ) : (
                    intern.organization
                  )}
                </p>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1.25rem', flex: 1 }}>
                  {intern.description}
                </p>

                {intern.skillsLearned && intern.skillsLearned.length > 0 && (
                  <div style={{ paddingTop: '0.9rem', borderTop: '1px solid var(--border-color)', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {intern.skillsLearned.map((sk, i) => (
                      <span key={i} className="badge badge-blue">{sk}</span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InternshipsSection;
