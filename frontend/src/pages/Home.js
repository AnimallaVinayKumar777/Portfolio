import React from 'react';

export default function Home({ resume }) {
  if (!resume) return <div className="loading">Loading...</div>;

  return (
    <div className="page home" aria-labelledby="home-heading">
      <section className="hero fade-in">
        <div className="hero-content">
          <div className="hero-left">
            <h1 id="home-heading" className="hero-title">Animalla Vinay Kumar</h1>
            <p className="hero-subtitle">Software Developer</p>
            <p className="hero-description">
              Passionate about creating innovative web solutions with modern technologies.
              Experienced in building scalable applications and delivering exceptional user experiences.
            </p>
            <div className="cta">
              <a className="btn primary" href={resume.github} target="_blank" rel="noreferrer">View GitHub</a>
              <a className="btn secondary" href={resume.linkedin} target="_blank" rel="noreferrer">View LinkedIn</a>
            </div>
          </div>
          <div className="hero-right">
            <div className="code-card glass-card">
              <pre className="code-content">
                <code>
                  <span className="code-keyword">const</span> <span className="code-variable">developer</span> = {'{'}<br/>
                  &nbsp;&nbsp;<span className="code-property">name:</span> <span className="code-string">'Animalla Vinay Kumar'</span>,<br/>
                  &nbsp;&nbsp;<span className="code-property">role:</span> <span className="code-string">'Full Stack Developer'</span>,<br/>
                  &nbsp;&nbsp;<span className="code-property">skills:</span> [<span className="code-string">'React'</span>, <span className="code-string">'Node.js'</span>, <span className="code-string">'Python'</span><span className="code-string">'Java'</span>],<br/>
                  &nbsp;&nbsp;<span className="code-property">passionate:</span> <span className="code-boolean">true</span><br/>
                  {'}'};
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
