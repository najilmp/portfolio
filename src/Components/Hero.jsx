import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero fade-in">
      <div className="hero-container">
        <h1 className="hero-title">
          Java Full Stack Developer
        </h1>
        <p className="hero-subtitle">
          Building scalable backend systems with Java & Spring Boot,
          combined with modern frontend applications using React.
        </p>
        <p className="hero-description">
          BCA graduate with a strong foundation in the Java ecosystem,
          specializing in backend development, RESTful API design, and
          efficient database architecture. Experienced in building
          responsive, user-friendly interfaces with React, delivering
          reliable end-to-end web solutions focused on performance and scalability.
        </p>
        <div className="hero-resume">
          <button
            className="resume-button"
            onClick={() => {
              window.open('https://drive.google.com/file/d/1zMqc4kj_Xc-AVpyniKHR02RVm6F6edBY/view?usp=drive_link', '_blank'); // Opens resume in new tab
            }}
          >
            Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;