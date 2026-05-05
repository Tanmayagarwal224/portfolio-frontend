import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectData = [
    {
      title: "Ecommerce Clothes Website",
      description: "A modern e-commerce platform for clothing with user login, product filters, shopping cart, and secure checkout using the MERN stack.",
      link: "https://ecommerce-frontend-rouge-kappa-50.vercel.app/"
    },
    {
      title: "Online Doctor appointment website",
      description: "Developed a full-stack Online Doctor Appointment Website using the MERN stack that allows patients to book appointments, view doctor availability, and manage schedules efficiently.",
      link: "https://docontime-frontend.vercel.app/"
    }
    
    
  ];

  return (
    <div className="projects-container">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="project-links">
              <a href={project.link} target="_blank" rel="noopener noreferrer">Watch Project</a>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
