import React, { useEffect, useState } from 'react';

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Navbar() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.section'));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const id = e.target.id || e.target.getAttribute('id');
          if (id) setActive(id);
        }
      });
    }, { threshold: 0.45 });
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="nav fade-in" role="navigation" aria-label="Main navigation">
      <div className="nav-left">Portfolio</div>
      <div className="nav-right">
        <button onClick={() => scrollToId('home')} className={`nav-btn ${active==='home'?'active':''}`}>Home</button>
        <button onClick={() => scrollToId('about')} className={`nav-btn ${active==='about'?'active':''}`}>About</button>
        <button onClick={() => scrollToId('projects')} className={`nav-btn ${active==='projects'?'active':''}`}>Projects</button>
        <button onClick={() => scrollToId('blog')} className={`nav-btn ${active==='blog'?'active':''}`}>Blog</button>
        <button onClick={() => scrollToId('skills')} className={`nav-btn ${active==='skills'?'active':''}`}>Skills</button>
        <button onClick={() => scrollToId('resume')} className={`nav-btn ${active==='resume'?'active':''}`}>Resume</button>
        <button onClick={() => scrollToId('contact')} className={`nav-btn ${active==='contact'?'active':''}`}>Contact</button>
      </div>
    </nav>
  );
}

