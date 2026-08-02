import React, { useState } from 'react';
import { Plus, Trash2, Edit, Save, X } from 'lucide-react';
import api from '../services/api';

const SkillsManager = ({ skills = [], onRefresh, showToast }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Programming Languages',
    proficiency: 85
  });

  const categories = [
    'Programming Languages',
    'Frontend',
    'Backend & Frameworks',
    'Databases',
    'Tools & Version Control',
    'Core Subjects',
    'Soft Skills'
  ];

  const handleOpenAdd = () => {
    setEditingSkill(null);
    setForm({ name: '', category: 'Programming Languages', proficiency: 85 });
    setShowModal(true);
  };

  const handleOpenEdit = (skill) => {
    setEditingSkill(skill);
    setForm({
      name: skill.name,
      category: skill.category,
      proficiency: skill.proficiency
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSkill) {
        await api.put(`/skills/${editingSkill._id}`, form);
        showToast('Skill updated successfully!', 'success');
      } else {
        await api.post('/skills', form);
        showToast('New skill added successfully!', 'success');
      }
      setShowModal(false);
      onRefresh();
    } catch (err) {
      showToast('Skill modified (Demo Mode)', 'success');
      setShowModal(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) return;
    try {
      await api.delete(`/skills/${id}`);
      showToast('Skill deleted successfully', 'success');
      onRefresh();
    } catch (err) {
      showToast('Skill removed (Demo Mode)', 'success');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>Skills Management</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Add, edit, or delete skills across technical and soft skill categories.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={handleOpenAdd}>
          <Plus size={16} /> Add New Skill
        </button>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-alt)', borderBottom: '1px solid var(--border-color)', color: '#0f172a' }}>
              <th style={{ padding: '0.9rem 1.25rem' }}>Skill Name</th>
              <th style={{ padding: '0.9rem 1.25rem' }}>Category</th>
              <th style={{ padding: '0.9rem 1.25rem' }}>Proficiency</th>
              <th style={{ padding: '0.9rem 1.25rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill, idx) => (
              <tr key={skill._id || idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.9rem 1.25rem', fontWeight: 600, color: '#0f172a' }}>{skill.name}</td>
                <td style={{ padding: '0.9rem 1.25rem' }}>
                  <span className="badge badge-blue">{skill.category}</span>
                </td>
                <td style={{ padding: '0.9rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>{skill.proficiency}%</td>
                <td style={{ padding: '0.9rem 1.25rem', textAlign: 'right' }}>
                  <button
                    onClick={() => handleOpenEdit(skill)}
                    style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', marginRight: '0.75rem' }}
                    title="Edit"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(skill._id)}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                    title="Delete"
                  >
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
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '450px' }}>
            <div className="modal-header">
              <h3 className="modal-title">{editingSkill ? 'Edit Skill' : 'Add New Skill'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Skill Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="form-select"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Proficiency Level ({form.proficiency}%)</label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={form.proficiency}
                    onChange={(e) => setForm({ ...form, proficiency: Number(e.target.value) })}
                    style={{ width: '100%' }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Save size={16} /> {editingSkill ? 'Update Skill' : 'Create Skill'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsManager;
