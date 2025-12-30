import React from 'react';
import './Projects.css';

const Projects = () => {
  // Placeholder project data
  const projects = [
    {
      id: 1,
      title: 'Sales Savvy',
      description: 'A robust e-commerce ecosystem. I engineered the backend with Spring Boot to handle complex workflows like order processing and secure Razorpay integration, while ensuring secure access via JWT authentication.',
      tech: 'Java, Spring Boot, MySQL, JWT',
      github: 'https://github.com/najilmp/salessavvy-backend'
    },
    {
      id: 2,
      title: 'Taskify',
      description: 'A focused task management interface built to demonstrate clean React architecture. It features dynamic task filtering, persistent local storage, and a responsive UI built with modular CSS components.',
      tech: 'ReactJS, JavaScript, CSS3, LocalStorage',
      github: 'https://github.com/najilmp/taskify'
    },
    {
      title: 'Portfolio Website',
      description:  'A modern, responsive portfolio website built with React and Vite to showcase projects and technical skills.',
      tech: 'React, Vite, JavaScript, CSS3',
      github: 'sdsdsd'
}
  ];

  return (
    <section id="projects" className="projects fade-in">
      <div className="projects-container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          A selection of projects showcasing development expertise
        </p>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                <span className="tech-label">Technologies:</span>
                <span className="tech-stack">{project.tech}</span>
              </div>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-link"
                >
                  View on GitHub
                </a>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;