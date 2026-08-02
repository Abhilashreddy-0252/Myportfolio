import React, { useState } from 'react';
import { Award, Calendar, ExternalLink, Image, ShieldCheck } from 'lucide-react';

const CertsSection = ({ certifications = [] }) => {
  const [activeCert, setActiveCert] = useState(null);

  const getOrgWebsite = (cert) => {
    if (cert?.verificationUrl && cert.verificationUrl !== '#' && cert.verificationUrl.startsWith('http')) {
      return cert.verificationUrl;
    }
    const org = cert?.organization?.toLowerCase() || '';
    if (org.includes('edunet')) return 'https://edunetfoundation.org/';
    if (org.includes('oracle')) return 'https://www.oracle.com/';
    if (org.includes('servicenow')) return 'https://www.servicenow.com/';
    if (org.includes('ey') || org.includes('microsoft')) return 'https://www.ey.com/';
    return null;
  };

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Verified Accomplishments</span>
          <h2 className="section-title">Certifications & Credentials</h2>
          <p className="section-subtitle">Official industry certifications and professional training credentials earned from global organizations.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem' }}>
          {certifications.map((cert) => {
            const orgUrl = getOrgWebsite(cert);
            return (
              <div key={cert._id || cert.name} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                {cert.certificateImage && (
                  <div 
                    style={{ width: '100%', height: '160px', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1rem', border: '1px solid var(--border-color)', cursor: 'pointer' }}
                    onClick={() => setActiveCert(cert)}
                  >
                    <img src={cert.certificateImage} alt={cert.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div>
                    {orgUrl ? (
                      <a
                        href={orgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="badge badge-blue"
                        style={{ fontSize: '0.78rem', marginBottom: '0.4rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}
                        title={`Click to visit official ${cert.organization} website`}
                      >
                        {cert.organization} <ExternalLink size={12} />
                      </a>
                    ) : (
                      <span className="badge badge-blue" style={{ fontSize: '0.78rem', marginBottom: '0.4rem' }}>
                        {cert.organization}
                      </span>
                    )}

                    <h3 
                      style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.4, cursor: 'pointer' }}
                      onClick={() => setActiveCert(cert)}
                    >
                      {cert.name}
                    </h3>
                  </div>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', marginTop: 'auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#64748b', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={14} color="var(--primary)" />
                      <span>{cert.year}</span>
                    </div>
                    {cert.credentialId && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <ShieldCheck size={14} color="#10b981" />
                        <span>ID: {cert.credentialId}</span>
                      </div>
                    )}
                  </div>

                  <button
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => setActiveCert(cert)}
                  >
                    <Image size={16} /> View Certificate Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certificate Image Modal */}
      {activeCert && (
        <div className="modal-backdrop" onClick={() => setActiveCert(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px' }}>
            <div className="modal-header">
              <div>
                {getOrgWebsite(activeCert) ? (
                  <a
                    href={getOrgWebsite(activeCert)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="badge badge-blue"
                    style={{ fontSize: '0.78rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                    title={`Click to visit official ${activeCert.organization} website`}
                  >
                    {activeCert.organization} <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="badge badge-blue" style={{ fontSize: '0.78rem' }}>{activeCert.organization}</span>
                )}
                <h3 className="modal-title" style={{ fontSize: '1.25rem', marginTop: '0.3rem' }}>{activeCert.name}</h3>
              </div>
              <button className="modal-close" onClick={() => setActiveCert(null)}>×</button>
            </div>
            <div className="modal-body" style={{ textAlign: 'center' }}>
              {activeCert.certificateImage ? (
                <div style={{ width: '100%', maxHeight: '520px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)', marginBottom: '1.25rem', backgroundColor: '#f8fafc' }}>
                  <img src={activeCert.certificateImage} alt={activeCert.name} style={{ width: '100%', height: '100%', objectFit: 'contain', maxHeight: '500px' }} />
                </div>
              ) : (
                <div style={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                  <Award size={36} />
                </div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.9rem', color: '#64748b', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                <span>Issued: {activeCert.year} | Recipient: ABHILASH REDDY GURRALA</span>
                {activeCert.credentialId && <span>Credential ID: <strong>{activeCert.credentialId}</strong></span>}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertsSection;
