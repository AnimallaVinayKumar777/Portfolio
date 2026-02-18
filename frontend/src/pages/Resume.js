import React from 'react';

export default function Resume({ resume }) {
  if (!resume) return <div className="loading">Loading...</div>;

  return (
    <div className="page resume" aria-labelledby="resume-heading">
      <section className="resume-section fade-in">
        <h1 id="resume-heading" className="resume-title">Resume</h1>
        <div className="resume-cards">
          <div className="resume-card glass-card">
            <h2>Download Resume</h2>
            <p>Get a detailed overview of my experience, skills, and achievements in a downloadable PDF format.</p>
            <a href="http://localhost:8080/resume.pdf" className="btn primary" download>Download PDF</a>
          </div>
          <div className="resume-card glass-card">
            <h2>Key Highlights</h2>
            <ul className="highlights-list">
              <li>Experienced Full Stack Developer with expertise in React, Node.js, and cloud technologies.</li>
              <li>Proficient in modern web development practices, including responsive design and API integration.</li>
              <li>Strong background in software engineering, with a focus on scalable and maintainable code.</li>
              <li>Skilled in project management and collaboration using Agile methodologies.</li>
              <li>Passionate about continuous learning and staying updated with the latest industry trends.</li>
              <li>Committed to delivering high-quality solutions that meet client needs and exceed expectations.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
