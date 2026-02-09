import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaGraduationCap, FaCode, FaBrain } from 'react-icons/fa';

const About = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src="/ajith_profile.jpg" alt="Ajith Kumar" />
            <div className="about-image-overlay"></div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Goal-Driven AI & Data Science Student</h3>
            <p>
              I'm a passionate B.Tech AI & Data Science student with hands-on experience in Python, 
              Machine Learning, and Prompt Engineering. I love building intelligent systems that solve 
              real-world problems using data-driven insights.
            </p>
            <p>
              Skilled in developing AI solutions, automating workflows, and applying analytical thinking 
              to optimize decision-making processes. Currently seeking to contribute to dynamic projects 
              in Artificial Intelligence and Data Science.
            </p>

            <div className="about-info">
              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <div>
                  <h4>Location</h4>
                  <p>Tirupur, Tamil Nadu</p>
                </div>
              </div>
              <div className="info-item">
                <FaGraduationCap className="info-icon" />
                <div>
                  <h4>Education</h4>
                  <p>B.Tech AI & Data Science</p>
                  <p className="small">RVS College of Engineering</p>
                  <p className="small">2023 - 2027</p>
                </div>
              </div>
              <div className="info-item">
                <FaCode className="info-icon" />
                <div>
                  <h4>Specialization</h4>
                  <p>AI, ML, Data Science</p>
                </div>
              </div>
              <div className="info-item">
                <FaBrain className="info-icon" />
                <div>
                  <h4>Focus Areas</h4>
                  <p>Python, ML, Prompt Engineering</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
