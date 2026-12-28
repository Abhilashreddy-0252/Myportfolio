import React, { useState } from 'react';
import { Code, Layout, Server, Database, GitBranch, Cpu, Lightbulb, Box } from 'lucide-react';

const categoryIcons = {
  'Programming Languages': Code,
  'Frontend': Layout,
  'Backend & Frameworks': Server,
  'Databases': Database,
  'Tools & Version Control': GitBranch,
  'Core Subjects': Cpu,
  'Soft Skills': Lightbulb
};

const SkillsSection = ({ skills = [] }) => {
  const categories = [
    'All',
    'Programming Languages',
    'Frontend',
    'Backend & Frameworks',
    'Databases',
    'Tools & Version Control',
    'Core Subjects',
    'Soft Skills'
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter((s) => s.category === selectedCategory);

  // Group by category for the structured display
  const groupedSkills = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Technical & Professional Competencies</span>
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">Categorized skills proficiency based on academic coursework, hands-on projects, and training.</p>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem', marginBottom: '3rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {selectedCategory === 'All' ? (
          /* Render Categorized Grid Cards */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2rem' }}>
            {Object.keys(groupedSkills).map((catName) => {
              const CategoryIcon = categoryIcons[catName] || Box;
              return (
                <div key={catName} className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CategoryIcon size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>{catName}</h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {groupedSkills[catName].map((skill) => (
                      <div key={skill._id || skill.name}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                          <span>{skill.name}</span>
                          <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{skill.proficiency}%</span>
                        </div>
                        <div style={{ height: '8px', backgroundColor: 'var(--bg-alt)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                          <div
                            style={{
                              height: '100%',
                              width: `${skill.proficiency}%`,
                              backgroundColor: 'var(--primary)',
                              borderRadius: 'var(--radius-full)',
                              transition: 'width 1s ease-in-out'
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Render Filtered List */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
            {filteredSkills.map((skill) => (
              <div key={skill._id || skill.name} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                  <span>{skill.name}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{skill.proficiency}%</span>
                </div>
                <div style={{ height: '8px', backgroundColor: 'var(--bg-alt)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${skill.proficiency}%`,
                      backgroundColor: 'var(--primary)',
                      borderRadius: 'var(--radius-full)',
                      transition: 'width 1s ease-in-out'
                    }}
                  />
                </div>
                <span className="badge badge-blue" style={{ marginTop: '0.75rem' }}>{skill.category}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
