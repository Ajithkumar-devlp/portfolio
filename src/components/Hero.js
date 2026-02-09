import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <motion.div
          className="hero-image-container"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <img src="/ajith_profile.jpg" alt="Ajith Kumar" className="hero-image" />
          <div className="hero-image-ring"></div>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Hi, I'm <span className="gradient-text">Ajith Kumar</span>
        </motion.h1>

        <motion.div
          className="hero-subtitle"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="typing-text">AI Engineer | Python Backend Developer | ML Engineer</span>
        </motion.div>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          B.Tech AI & Data Science Student passionate about building intelligent systems
          that solve real-world problems using data-driven insights
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <motion.button
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </motion.button>
          <motion.button
            className="btn btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
          </motion.button>
        </motion.div>

        <motion.div
          className="hero-social"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <motion.a href="tel:6374273122" whileHover={{ scale: 1.2, rotate: 5 }}>
            <FaPhone />
          </motion.a>
          <motion.a href="mailto:ajithramesh022@gmail.com" whileHover={{ scale: 1.2, rotate: 5 }}>
            <FaEnvelope />
          </motion.a>
          <motion.a href="https://github.com/Ajithkumar-devlp" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, rotate: 5 }}>
            <FaGithub />
          </motion.a>
          <motion.a href="https://www.linkedin.com/in/-ajith-kumar" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, rotate: 5 }}>
            <FaLinkedin />
          </motion.a>
        </motion.div>
      </div>

      <div className="hero-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>
    </section>
  );
};

export default Hero;
