import React from 'react';
import './Contact.css';

const Contact = () => {
  const contactLinks = [
    {
      id: 1,
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/najilnoushad/',
      icon: '💼'
    },
    {
      id: 2,
      name: 'GitHub',
      url: 'https://github.com/najilmp/',
      icon: '🔗'
    },
    {
      id: 3,
      name: 'Email',
      url: 'mailto:najilmp@gmail.com',
      icon: '✉️'
    }
  ];

  return (
    <section id="contact" className="contact fade-in">
      <div className="contact-container">
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle">
          Let's connect and discuss opportunities
        </p>

        <div className="contact-links">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="contact-icon">{link.icon}</span>
              <span className="contact-name">{link.name}</span>
            </a>
          ))}
        </div>

        <div className="contact-note">
          <p>
            Feel free to reach out for collaboration, job opportunities, 
            or just to say hello. I'm always open to discussing new projects 
            and ideas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;