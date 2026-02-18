import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import Skills from './pages/Skills';

export default function App() {
  const [resume, setResume] = useState(null);

  useEffect(() => {
    fetch('/api/resume')
      .then((r) => r.json())
      .then(setResume)
      .catch(console.error);
  }, []);

  // Scroll reveal for sections
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.section'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('in-view');
      });
    }, { threshold: 0.2 });
    sections.forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <div id="home" className="section"><Home resume={resume} /></div>
        <div id="about" className="section"><About resume={resume} /></div>
        <div id="projects" className="section"><Projects resume={resume} /></div>
        <div id="blog" className="section"><Blog resume={resume} /></div>
        <div id="skills" className="section"><Skills resume={resume} /></div>
        <div id="resume" className="section"><Resume resume={resume} /></div>
        <div id="contact" className="section"><Contact resume={resume} /></div>
      </main>
      <footer className="footer">
        <div>© {new Date().getFullYear()} ANIMALLA VINAY KUMAR</div>
      </footer>
    </div>
  );
}
