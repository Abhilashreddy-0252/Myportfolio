import React, { useState, useEffect } from 'react';
import { Mail, Trash2, CheckCircle } from 'lucide-react';
import api from '../services/api';

const MessagesManager = ({ showToast }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const res = await api.get('/messages');
      setMessages(res.data.data);
    } catch (err) {
      // Demo fallback messages
      setMessages([
        {
          _id: 'm1',
          name: 'Tech Recruiter',
          email: 'recruiter@techcorp.com',
          subject: 'Software Engineering Role Inquiry',
          message: 'Hi Abhilash, we reviewed your projects on GitHub and would like to discuss an entry-level Full Stack Developer role!',
          createdAt: new Date(),
          read: false
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await api.put(`/messages/${id}/read`);
      setMessages(messages.map(m => m._id === id ? { ...m, read: true } : m));
      showToast('Marked as read', 'success');
    } catch (err) {
      setMessages(messages.map(m => m._id === id ? { ...m, read: true } : m));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete message from inbox?')) return;
    try {
      await api.delete(`/messages/${id}`);
      setMessages(messages.filter(m => m._id !== id));
      showToast('Message deleted', 'success');
    } catch (err) {
      setMessages(messages.filter(m => m._id !== id));
      showToast('Deleted (Demo Mode)', 'success');
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>Messages Inbox</h2>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Submitted user inquiries from the public contact form stored in MongoDB.</p>
      </div>

      {messages.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <Mail size={40} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
          <p style={{ color: '#64748b' }}>No contact messages in your inbox yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {messages.map((msg) => (
            <div
              key={msg._id}
              className="card"
              style={{
                borderLeft: msg.read ? '4px solid #cbd5e1' : '4px solid var(--primary)',
                backgroundColor: msg.read ? 'var(--bg-surface)' : 'var(--primary-light)'
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>{msg.subject}</h3>
                  <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                    From: <strong>{msg.name}</strong> ({msg.email})
                  </span>
                </div>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </div>

              <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6, margin: '0.75rem 0' }}>
                {msg.message}
              </p>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)' }}>
                {!msg.read && (
                  <button className="btn btn-secondary btn-sm" onClick={() => handleMarkRead(msg._id)}>
                    <CheckCircle size={14} /> Mark as Read
                  </button>
                )}
                <button className="btn btn-secondary btn-sm" onClick={() => handleDelete(msg._id)} style={{ color: '#ef4444' }}>
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesManager;
