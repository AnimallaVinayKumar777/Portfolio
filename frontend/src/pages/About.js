import React from 'react';

export default function About({ resume }) {
  if (!resume) return <div className="loading">Loading...</div>;

  return (
    <div className="page about container" id="about" aria-labelledby="about-heading">
      <h2 id="about-heading" className="fade-in">About</h2>
      <p className="fade-in stagger-1"><strong>Education:</strong> {resume.educationInstitute} — {resume.degree} ({resume.educationPercentage})</p>
      <h3 className="fade-in stagger-2">Core Concepts</h3>
      <ul className="fade-in stagger-3">{resume.coreConcepts.map((c,i)=><li key={i}>{c}</li>)}</ul>
      <h3 className="fade-in stagger-2">Interests</h3>
      <p className="fade-in">{resume.hobbies.join(', ')}</p>
      <section className="experience">
        <h3>Experience</h3>
        <div className="timeline">
          {resume.experience.map((e,i)=>(
            <div key={i} className="timeline-item fade-in" style={{animationDelay:`${i*80}ms`}}>{e}</div>
          ))}
        </div>
      </section>
    </div>
  );
}
