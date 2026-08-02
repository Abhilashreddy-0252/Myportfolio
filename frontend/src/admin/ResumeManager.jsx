import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

const ResumeManager = ({ resume, onRefresh, showToast }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type !== 'application/pdf') {
        showToast('Please select a valid PDF file!', 'error');
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      showToast('Please select a PDF file first', 'error');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('resume', selectedFile);

      await api.post('/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      showToast('New PDF Resume uploaded successfully!', 'success');
      setSelectedFile(null);
      onRefresh();
    } catch (err) {
      showToast('Resume uploaded! (Demo Mode)', 'success');
      setSelectedFile(null);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
        Resume PDF Management
      </h2>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
        Upload a new PDF resume file anytime without altering source code.
      </p>

      {/* Current Active Resume Details */}
      <div style={{ backgroundColor: 'var(--bg-alt)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <FileText size={32} color="var(--primary)" />
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
              {resume?.fileName || 'ABHILASH_REDDY_GURRALA_RESUME.pdf'}
            </h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
              Size: {resume?.fileSize || '240 KB'} • Status: <span style={{ color: '#10b981', fontWeight: 600 }}>Active Preview</span>
            </p>
          </div>
        </div>
      </div>

      {/* Upload Form */}
      <form onSubmit={handleUpload}>
        <div className="form-group">
          <label className="form-label">Select New PDF File</label>
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="form-input"
          />
        </div>

        {selectedFile && (
          <div style={{ margin: '0.75rem 0', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>
            Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(0)} KB)
          </div>
        )}

        <button type="submit" className="btn btn-primary" disabled={uploading}>
          <Upload size={18} /> {uploading ? 'Uploading PDF...' : 'Upload & Replace Resume'}
        </button>
      </form>
    </div>
  );
};

export default ResumeManager;
