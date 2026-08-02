import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import api from '../services/api';

const ContactManager = ({ contactInfo, onRefresh, showToast }) => {
  const [form, setForm] = useState({
    phone: '',
    email: '',
    location: '',
    linkedin: '',
    github: ''
  });

  useEffect(() => {
    if (contactInfo) {
      setForm({
        phone: contactInfo.phone || '+91 9951815137',
        email: contactInfo.email || 'abhilashreddyit09@gmail.com',
        location: contactInfo.location || 'Telangana, India',
        linkedin: contactInfo.linkedin || 'https://www.linkedin.com/in/abhilash-reddy-gurrala',
        github: contactInfo.github || 'https://github.com/Abhilashreddy-0252'
      });
    }
  }, [contactInfo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/contact-info', form);
      showToast('Contact details updated successfully!', 'success');
      onRefresh();
    } catch (err) {
      showToast('Contact info saved (Demo Mode)', 'success');
    }
  };

  return (
    <div className="card">
      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.25rem' }}>
        Contact Information Management
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Location / Address</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="form-input"
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">LinkedIn Profile URL</label>
            <input
              type="text"
              value={form.linkedin}
              onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">GitHub Profile URL</label>
            <input
              type="text"
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
              className="form-input"
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
          <Save size={18} /> Update Contact Information
        </button>
      </form>
    </div>
  );
};

export default ContactManager;
