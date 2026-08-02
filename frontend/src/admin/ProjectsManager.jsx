import React, { useState } from 'react';
import { Plus, Trash2, Edit, Save, Github, ExternalLink } from 'lucide-react';
import api from '../services/api';

const ProjectsManager = ({ projects = [], onRefresh, showToast }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [form, setForm] = useState({
    title: '',
    shortDescription: '',
    overview: '',
    objectives: '',
    technologies: '',
    features: '',
    challenges: '',
    outcomes: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: 'Machine Learning / Web Development'
  });

  const handleOpenAdd = () => {
    setEditingProject(null);
    setForm({
      title: '',
      shortDescription: '',
      overview: '',
      objectives: '',
      technologies: '',
      features: '',
      challenges: '',
      outcomes: '',
      githubUrl: '',
      liveDemoUrl: '',
      category: 'Machine Learning'
    });
    setShowModal(true);
  };

  const handleOpenEdit = (proj) => {
    setEditingProject(proj);
    setForm({
      title: proj.title,
      shortDescription: proj.shortDescription,
      overview: proj.overview || '',
      objectives: Array.isArray(proj.objectives) ? proj.objectives.join(', ') : (proj.objectives || ''),
      technologies: Array.isArray(proj.technologies) ? proj.technologies.join(', ') : (proj.technologies || ''),
      features: Array.isArray(proj.features) ? proj.features.join(', ') : (proj.features || ''),
      challenges: proj.challenges || '',
      outcomes: proj.outcomes || '',
      githubUrl: proj.githubUrl || '',
      liveDemoUrl: proj.liveDemoUrl || '',
      category: proj.category || 'Machine Learning'
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProject) {
        await api.put(`/projects/${editingProject._id}`, form);
        showToast('Project updated successfully!', 'success');
      } else {
        await api.post('/projects', form);
        showToast('Project added successfully!', 'success');
      }
      setShowModal(false);
      onRefresh();
    } catch (err) {
      showToast('Project saved (Demo Mode)', 'success');
      setShowModal(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await api.delete(`/projects/${id}`);
      showToast('Project deleted successfully', 'success');
      onRefresh();
    } catch (err) {
      showToast('Project removed (Demo Mode)', 'success');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>Projects Management</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Create, modify, or remove portfolio projects displayed on the public site.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={handleOpenAdd}>
          <Plus size={16} /> Add Unlimited Projects
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {projects.map((proj) => (
          <div key={proj._id || proj.title} className="card">
            <span className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>{proj.category}</span>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.4rem' }}>{proj.title}</h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem', lineHeight: 1.5 }}>
              {proj.shortDescription}
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => handleOpenEdit(proj)} style={{ flex: 1 }}>
                <Edit size={14} /> Edit Project
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => handleDelete(proj._id)} style={{ color: '#ef4444' }}>
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '650px' }}>
            <div className="modal-header">
              <h3 className="modal-title">{editingProject ? 'Edit Project Details' : 'Add New Project'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Project Title</label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <input
                      type="text"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="form-input"
                      placeholder="e.g. Machine Learning, Web Dev"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Short Description (Card Subtitle)</label>
                  <input
                    type="text"
                    value={form.shortDescription}
                    onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Detailed Overview (Modal Body)</label>
                  <textarea
                    rows="3"
                    value={form.overview}
                    onChange={(e) => setForm({ ...form, overview: e.target.value })}
                    className="form-textarea"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Technologies (Comma separated)</label>
                  <input
                    type="text"
                    value={form.technologies}
                    onChange={(e) => setForm({ ...form, technologies: e.target.value })}
                    className="form-input"
                    placeholder="Python, OpenCV, Machine Learning"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Key Features (Comma separated)</label>
                  <input
                    type="text"
                    value={form.features}
                    onChange={(e) => setForm({ ...form, features: e.target.value })}
                    className="form-input"
                    placeholder="Real-time detection, Pattern analysis"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">GitHub Repository URL</label>
                    <input
                      type="text"
                      value={form.githubUrl}
                      onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Live Demo URL</label>
                    <input
                      type="text"
                      value={form.liveDemoUrl}
                      onChange={(e) => setForm({ ...form, liveDemoUrl: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  <Save size={16} /> {editingProject ? 'Save Project Changes' : 'Create Project'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsManager;
