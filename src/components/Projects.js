import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode, FaDatabase, FaEye, FaChartLine } from 'react-icons/fa';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: 'AURUM - Investment Platform',
      icon: <FaChartLine />,
      description: 'Intelligent precious metals investment platform with real-time tracking',
      fullDescription: 'Comprehensive web platform for gold and silver investments with real-time price tracking across 25+ platforms, SIP calculator, portfolio management, and advanced analysis tools. Built with Next.js, TypeScript, Firebase, and FastAPI backend with web scraping capabilities.',
      tech: ['Next.js', 'TypeScript', 'Firebase', 'FastAPI', 'Python'],
      color: '#00ffff'
    },
    {
      title: 'Used Car Price Prediction',
      icon: <FaChartLine />,
      description: 'ML model for predicting used car prices with high accuracy',
      fullDescription: 'Implemented a regression-based Machine Learning model using Python, Pandas, and scikit-learn achieving 92% prediction accuracy. The model analyzes various car features to provide accurate price predictions.',
      tech: ['Python', 'Pandas', 'Scikit-learn', 'ML'],
      color: '#06b6d4'
    },
    {
      title: 'Face Recognition System',
      icon: <FaEye />,
      description: 'Secure identity verification system using computer vision',
      fullDescription: 'Built a face recognition system using OpenCV for secure identity verification and automation. The system can detect and recognize faces in real-time with high accuracy.',
      tech: ['Python', 'OpenCV', 'Computer Vision'],
      color: '#3b82f6'
    },
    {
      title: 'Library Management System',
      icon: <FaDatabase />,
      description: 'Automated system for managing library operations',
      fullDescription: 'Created a comprehensive library management system using Python and MySQL to automate book issue and return processes. Features include book tracking, user management, and automated notifications.',
      tech: ['Python', 'MySQL', 'Database'],
      color: '#f97316'
    },
    {
      title: 'Quiz Game',
      icon: <FaCode />,
      description: 'Interactive quiz application with engaging UI',
      fullDescription: 'Developed an interactive quiz game using Python to enhance user engagement and logic building. Features multiple categories, scoring system, and difficulty levels.',
      tech: ['Python', 'GUI', 'Logic'],
      color: '#ec4899'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-icon" style={{ background: project.color }}>
                {project.icon}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <button className="project-btn">View Details</button>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="project-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="project-modal"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-icon" style={{ background: selectedProject.color }}>
                  {selectedProject.icon}
                </div>
                <h2>{selectedProject.title}</h2>
                <p>{selectedProject.fullDescription}</p>
                <div className="modal-tech">
                  {selectedProject.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <button className="close-btn" onClick={() => setSelectedProject(null)}>
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
