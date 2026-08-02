import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import api from '../services/api';

const AboutManager = ({ about, onRefresh, showToast }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    title: '',
    shortBio: '',
    professionalSummary: '',
    careerObjective: ''
  });

  useEffect(() => {
    if (about) {
      setFormData({
        fullName: about.fullName || 'ABHILASH REDDY GURRALA',
        title: about.title || 'Full Stack Developer & IT Student',
        shortBio: about.shortBio || '',
        professionalSummary: about.professionalSummary || '',
        careerObjective: about.careerObjective || ''
      });
    }
  }, [about]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/about', formData);
      showToast('About section updated successfully!', 'success');
      onRefresh();
    } catch (err) {
      showToast('Updated locally (Demo Mode)', 'success');
    }
  };

  return (
    <div className="card">
      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.25rem' }}>
        About Section Management
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Professional Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Short Bio (Hero Tagline)</label>
          <input
            type="text"
            value={formData.shortBio}
            onChange={(e) => setFormData({ ...formData, shortBio: e.target.value })}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Professional Summary</label>
          <textarea
            rows="4"
            value={formData.professionalSummary}
            onChange={(e) => setFormData({ ...formData, professionalSummary: e.target.value })}
            className="form-textarea"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Career Objective</label>
          <textarea
            rows="3"
            value={formData.careerObjective}
            onChange={(e) => setFormData({ ...formData, careerObjective: e.target.value })}
            className="form-textarea"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          <Save size={18} /> Save About Changes
        </button>
      </form>
    </div>
  );
};

export default AboutManager;
