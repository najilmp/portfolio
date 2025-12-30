import React from 'react';
import './Skills.css';

const Skills = () => {
  const backendSkills = ['Java', 'Spring Boot', 'Spring Framework', 'SQL', 'MySQL', 'PostgreSQL', 'REST APIs', 'JWT'];
  const frontendSkills = ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive Design'];
  const toolsSkills = ['MySQL', 'Git/GitHub', 'Docker', 'Maven', 'Postman', 'VS Code', 'STS', 'Cursor'];

  return (
    <section id="skills" className="skills fade-in">
      <div className="skills-container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I work with
        </p>

        <div className="skills-grid">
          <div className="skill-category">
            <h3 className="category-title">Backend</h3>
            <div className="skills-list">
              {backendSkills.map((skill, index) => (
                <span key={index} className="skill-item">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3 className="category-title">Frontend</h3>
            <div className="skills-list">
              {frontendSkills.map((skill, index) => (
                <span key={index} className="skill-item">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skill-category">
            <h3 className="category-title">Databases & Tools</h3>
            <div className="skills-list">
              {toolsSkills.map((skill, index) => (
                <span key={index} className="skill-item">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;