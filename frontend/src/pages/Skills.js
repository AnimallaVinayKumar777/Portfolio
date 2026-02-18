import React from 'react';

export default function Skills() {
  const groups = [
    {
      title: 'Web Essentials',
      items: [
        { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' }
      ]
    },
    {
      title: 'MERN Stack',
      items: [
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' }
      ]
    },
    {
      title: 'Programming Languages (Foundation)',
      items: [
        { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
        { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
        { name: 'Python (Basics)', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' }
      ]
    },
    {
      title: 'Java / Spring',
      items: [
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'Spring', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' }
      ]
    },
    {
      title: 'Version Control',
      items: [
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' }
      ]
    },
    {
      title: 'Soft Skills',
      items: [
        { name: 'Strong problem-solving and analytical thinking', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/brain.svg' },
        { name: 'Effective team collaboration and leadership', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/slack.svg' }
      ]
    },
    {
      title: 'Tools',
      items: [
        { name: 'Tableau', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/tableau.svg' },
        { name: 'Data Analysis Using R', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg' },
        { name: 'Complete MS Office', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/microsoftoffice.svg' }
      ]
    }
  ];

  return (
    <div className="page skills-page" id="skills" aria-labelledby="skills-heading">
      <section className="skills-section fade-in">
        <h1 id="skills-heading" className="skills-title">Skills</h1>
        <p className="skills-intro">A concise summary of my technical skills and strengths.</p>

        <div className="skills-grid">
          {groups.map((g, idx) => (
            <div key={idx} className="skill-card glass-card fade-in" style={{animationDelay:`${idx*80}ms`}}>
              <h3>{g.title}</h3>
              <div className="skill-badges">
                {g.items.map((s, i) => (
                  <span key={i} className="skill-badge" title={s.name}>
                    <img src={s.icon} alt="" aria-hidden="true" loading="lazy" />
                    <span className="skill-name">{s.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
