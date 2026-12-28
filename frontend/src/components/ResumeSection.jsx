import React from 'react';
import { FileText, Download, ExternalLink, ShieldCheck } from 'lucide-react';

const ResumeSection = ({ resume }) => {
  const fileName = resume?.fileName || 'ABHILASH_REDDY_GURRALA_RESUME.pdf';
  const filePath = resume?.filePath || '/resume.pdf';
  const fileSize = resume?.fileSize || '240 KB';

  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Curriculum Vitae</span>
          <h2 className="section-title">Resume & Qualifications</h2>
          <p className="section-subtitle">Preview or download my full technical resume containing detailed education, technical skills, and projects.</p>
        </div>

        <div className="card" style={{ maxWidth: '850px', margin: '0 auto', padding: '2rem' }}>
          {/* Header Action Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>{fileName}</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>PDF Document • {fileSize}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href={filePath} download={fileName} className="btn btn-primary btn-sm">
                <Download size={16} /> Download PDF
              </a>
              <a href={filePath} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                <ExternalLink size={16} /> Fullscreen View
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewer Box */}
          <div
            style={{
              width: '100%',
              height: '520px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              overflow: 'hidden',
              backgroundColor: 'var(--bg-alt)'
            }}
          >
            <iframe
              loading="lazy"
              src={`${filePath}#toolbar=0&navpanes=0`}
              title="Abhilash Reddy Gurrala Resume Preview"
              width="100%"
              height="100%"
              style={{ border: 'none' }}
            />
          </div>

          <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-light)' }}>
            <ShieldCheck size={16} color="var(--primary)" />
            <span>Always kept up-to-date via Admin Dashboard</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
