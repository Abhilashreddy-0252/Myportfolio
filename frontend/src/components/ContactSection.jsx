import React, { useState } from 'react';
import { Phone, Mail, MapPin, Linkedin, Github, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { submitContactFormService } from '../services/api';

const ContactSection = ({ contactInfo, showToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const phone = contactInfo?.phone || '+91 9951815137';
  const email = contactInfo?.email || 'abhilashreddyit09@gmail.com';
  const location = contactInfo?.location || 'Telangana, India';
  const linkedin = contactInfo?.linkedin || 'https://www.linkedin.com/in/abhilash-reddy-gurrala';
  const github = contactInfo?.github || 'https://github.com/Abhilashreddy-0252';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showToast('Please fill out all contact form fields', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactFormService(formData);
      if (res.success) {
        showToast('Thank you! Your message has been sent successfully.', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        showToast(res.message || 'Error submitting message', 'error');
      }
    } catch (err) {
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section-alt" data-nosnippet="">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">Have a question or want to discuss software engineering opportunities? Send a message below!</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem' }}>
          {/* Left Column: Direct Contact Info */}
          <div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem' }}>
              Let's Connect
            </h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-light)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Feel free to reach out directly via phone, email, or LinkedIn. I am actively seeking full-time opportunities and internships.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={22} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', display: 'block', fontWeight: 600 }}>Phone</span>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>{phone}</a>
                </div>
              </div>

              <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={22} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', display: 'block', fontWeight: 600 }}>Email</span>
                  <a href={`mailto:${email}`} style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>{email}</a>
                </div>
              </div>

              <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', display: 'block', fontWeight: 600 }}>Location</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>{location}</span>
                </div>
              </div>
            </div>

            {/* Social Cards */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                <Linkedin size={18} /> LinkedIn Profile
              </a>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                <Github size={18} /> GitHub Profile
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1.25rem' }}>
              Send a Direct Message
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Your Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Project Inquiry"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="form-textarea"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
                <Send size={18} /> {submitting ? 'Sending Message...' : 'Submit Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
