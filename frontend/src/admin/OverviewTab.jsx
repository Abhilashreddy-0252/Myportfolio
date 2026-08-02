import React from 'react';
import { Cpu, FolderGit2, Award, Mail, FileText, CheckCircle2 } from 'lucide-react';

const OverviewTab = ({ skills, projects, certifications, resume, showToast }) => {
  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#0f172a' }}>Dashboard Overview</h2>
        <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Quick overview of live portfolio statistics and management metrics.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Total Skills</span>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>{skills?.length || 17}</h3>
            </div>
            <Cpu size={32} color="var(--primary)" />
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid #10b981' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Live Projects</span>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>{projects?.length || 2}</h3>
            </div>
            <FolderGit2 size={32} color="#10b981" />
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Certifications</span>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>{certifications?.length || 5}</h3>
            </div>
            <Award size={32} color="#f59e0b" />
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid #8b5cf6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Resume Status</span>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#10b981', marginTop: '0.5rem' }}>
                <CheckCircle2 size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} /> Active PDF
              </h3>
            </div>
            <FileText size={32} color="#8b5cf6" />
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem' }}>System Status & Hints</h3>
        <ul style={{ paddingLeft: '1.25rem', color: '#475569', fontSize: '0.9rem', lineHeight: 1.7 }}>
          <li>All public data is initially seeded directly from <strong>Abhilash Reddy Gurrala's resume</strong>.</li>
          <li>Use the left sidebar tabs to add, update, or delete any skills, projects, certifications, or personal information.</li>
          <li>New PDF resumes uploaded through <strong>Resume Management</strong> update the public download & view buttons immediately.</li>
          <li>Submitted user contact inquiries are logged under <strong>Messages Inbox</strong>.</li>
        </ul>
      </div>
    </div>
  );
};

export default OverviewTab;
