import React, { useRef } from 'react';

export default function ProjectCard({ project, index }) {
  const ref = useRef(null);

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within element
    const y = e.clientY - rect.top;  // y position within element
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (x - cx) / cx;
    const dy = (y - cy) / cy;
    const rotX = (-dy * 6).toFixed(2);
    const rotY = (dx * 8).toFixed(2);
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
  }

  return (
    <article ref={ref} className="project-card" role="article" aria-labelledby={`proj-${index}`} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <img src={project.thumbnail || '/profile.svg'} alt={`${project.title} thumbnail`} style={{width:'100%',borderRadius:8}} />
      <h3 id={`proj-${index}`}>{project.title}</h3>
      <p>{project.short}</p>
      <div style={{display:'flex',gap:8,marginTop:8}}>
        {project.demo && <a className="btn" href={project.demo} target="_blank" rel="noreferrer">Live</a>}
        {project.repo && <a className="btn secondary" href={project.repo} target="_blank" rel="noreferrer">Code</a>}
        <button
          className="btn"
          onClick={() => {
            const el = document.getElementById(`case-${index}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          aria-label={`View details for ${project.title}`}>
          Case Study
        </button>
      </div>
    </article>
  );
}
