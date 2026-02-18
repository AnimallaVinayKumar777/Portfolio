import React from 'react';

export default function Contact({ resume }) {
  if (!resume) return <div className="loading">Loading...</div>;

  return (
    <div className="page contact" id="contact" aria-labelledby="contact-heading">
      <section className="hero fade-in">
        <div className="hero-content">
          <div className="hero-left">
            <h2 id="contact-heading" className="hero-title">Contact</h2>
            <p className="hero-description">Get in touch with me!</p>
            <p className="fade-in stagger-1">Email: <a href={`mailto:${resume.email}`}>{resume.email}</a></p>
            <p className="fade-in stagger-1">Phone: {resume.phone}</p>
            <p className="fade-in stagger-1">LinkedIn: <a href={resume.linkedin} target="_blank" rel="noreferrer">{resume.linkedin}</a></p>
            <p className="fade-in stagger-1">GitHub: <a href={resume.github} target="_blank" rel="noreferrer">{resume.github}</a></p>
          </div>
          <div className="hero-right">
            <div className="code-card glass-card">
              <div className="contact-form fade-in stagger-2" role="form" aria-label="Contact form (demo)">
                <input placeholder="Your name" aria-label="Your name" />
                <input placeholder="Your email" aria-label="Your email" />
                <textarea rows="5" placeholder="Message" aria-label="Message"></textarea>
                <button onClick={() => alert('Demo: Message sent!')}>Send </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
