import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      title: 'Python Backend Developer Intern',
      company: 'ST Solutions',
      period: 'August – September 2025',
      location: 'Remote',
      responsibilities: [
        'Worked on real-time backend development projects with Python, REST APIs, and database integration',
        'Enhanced problem-solving and debugging abilities through real-world project challenges',
        'Collaborated with development team and participated in client meetings',
        'Gathered requirements and delivered efficient solutions'
      ]
    },
    {
      title: 'AIML Intern',
      company: 'Carpediem Tech Innovations',
      period: 'June – July 2025',
      location: 'Remote',
      responsibilities: [
        'Developed and trained models for data-driven applications',
        'Conducted performance analysis and model optimization',
        'Gained hands-on experience in data preprocessing',
        'Worked on model training and evaluation techniques'
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-content">
                <div className="timeline-icon">
                  <FaBriefcase />
                </div>
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <div className="timeline-meta">
                  <span><FaCalendar /> {exp.period}</span>
                  <span><FaMapMarkerAlt /> {exp.location}</span>
                </div>
                <ul className="responsibilities">
                  {exp.responsibilities.map((resp, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i }}
                    >
                      {resp}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
