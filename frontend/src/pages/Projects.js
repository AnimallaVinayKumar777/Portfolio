import React, { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';

export default function Projects({ resume }) {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('all');
  // normalize projects into objects (always call useMemo to preserve hooks order)
  const projects = useMemo(() => {
    if (!resume) return [];
    return resume.projects.map((p, i) => ({
      id: i,
      title: p.split(':')[0] || `Project ${i+1}`,
      short: p,
      tags: p.toLowerCase().includes('mern') ? ['mern'] : ['web'],
      repo: resume.github,
      demo: null,
      thumbnail: '/profile.svg'
    }));
  }, [resume]);

  if (!resume) return <div className="loading">Loading...</div>;

  const tags = ['all', ...Array.from(new Set(projects.flatMap(p => p.tags)))];

  const filtered = projects.filter(p => (tag === 'all' || p.tags.includes(tag)) && (p.title.toLowerCase().includes(query.toLowerCase()) || p.short.toLowerCase().includes(query.toLowerCase())));

  return (
    <div className="page projects container" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="fade-in">Projects</h2>

      <div className="projects-controls">
        <input aria-label="Search projects" placeholder="Search projects" value={query} onChange={e=>setQuery(e.target.value)} className="projects-search" />
        <div className="projects-filters">
          {tags.map(t=> (
            <button key={t} onClick={()=>setTag(t)} className={t===tag? 'btn':'btn secondary'} aria-pressed={t===tag}>{t}</button>
          ))}
        </div>
      </div>

      <div className="card-grid">
        {filtered.map(p => (
          <div key={p.id}>
            <ProjectCard project={p} index={p.id} />
            <details id={`case-${p.id}`} style={{marginTop:8}}>
              <summary>Case Study</summary>
              <p><strong>Problem:</strong> Brief description.</p>
              <p><strong>Approach:</strong> Built with best practices and clean architecture.</p>
              <p><strong>Tech:</strong> MERN / Java / Android as applicable.</p>
              <p><strong>Outcome:</strong> Functional app demonstrating listed features.</p>
            </details>
          </div>
        ))}
        {filtered.length===0 && <p>No projects match.</p>}
      </div>
    </div>
  );
}
