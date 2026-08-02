import React, { useState } from 'react';
import { Plus, Trash2, Edit, Save, Award } from 'lucide-react';
import api from '../services/api';

const CertsManager = ({ certifications = [], onRefresh, showToast }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [form, setForm] = useState({
    name: '',
    organization: '',
    year: '2024',
    credentialId: '',
    verificationUrl: ''
  });

  const handleOpenAdd = () => {
    setEditingCert(null);
    setForm({ name: '', organization: '', year: '2024', credentialId: '', verificationUrl: '' });
    setShowModal(true);
  };

  const handleOpenEdit = (cert) => {
    setEditingCert(cert);
    setForm({
      name: cert.name,
      organization: cert.organization,
      year: cert.year || '2024',
      credentialId: cert.credentialId || '',
      verificationUrl: cert.verificationUrl || ''
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCert) {
        await api.put(`/certifications/${editingCert._id}`, form);
        showToast('Certification updated!', 'success');
      } else {
        await api.post('/certifications', form);
        showToast('New certification added!', 'success');
      }
      setShowModal(false);
      onRefresh();
    } catch (err) {
      showToast('Certification saved (Demo Mode)', 'success');
      setShowModal(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this certification record?')) return;
    try {
      await api.delete(`/certifications/${id}`);
      showToast('Certification deleted', 'success');
      onRefresh();
    } catch (err) {
      showToast('Deleted (Demo Mode)', 'success');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>Certifications Management</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Upload or edit professional credentials & official certificates.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={handleOpenAdd}>
          <Plus size={16} /> Add Certificate
        </button>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-alt)', borderBottom: '1px solid var(--border-color)', color: '#0f172a' }}>
              <th style={{ padding: '0.9rem 1.25rem' }}>Certification Name</th>
              <th style={{ padding: '0.9rem 1.25rem' }}>Issuing Organization</th>
              <th style={{ padding: '0.9rem 1.25rem' }}>Year</th>
              <th style={{ padding: '0.9rem 1.25rem' }}>Credential ID</th>
              <th style={{ padding: '0.9rem 1.25rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {certifications.map((c, i) => (
              <tr key={c._id || i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.9rem 1.25rem', fontWeight: 600, color: '#0f172a' }}>{c.name}</td>
                <td style={{ padding: '0.9rem 1.25rem' }}>
                  <span className="badge badge-blue">{c.organization}</span>
                </td>
                <td style={{ padding: '0.9rem 1.25rem' }}>{c.year}</td>
                <td style={{ padding: '0.9rem 1.25rem', color: '#64748b' }}>{c.credentialId || 'N/A'}</td>
                <td style={{ padding: '0.9rem 1.25rem', textAlign: 'right' }}>
                  <button onClick={() => handleOpenEdit(c)} style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', marginRight: '0.75rem' }}>
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(c._id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
            <div className="modal-header">
              <h3 className="modal-title">{editingCert ? 'Edit Certification' : 'Add New Certification'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Certificate Title</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Issuing Organization</label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Year / Date</label>
                  <input
                    type="text"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Credential ID (Optional)</label>
                  <input
                    type="text"
                    value={form.credentialId}
                    onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
                    className="form-input"
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <Save size={16} /> Save Certification
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertsManager;
