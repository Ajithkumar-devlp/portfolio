import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaDatabase, FaChartBar, FaBrain, FaCode, FaComments } from 'react-icons/fa';

const Skills = () => {
  const technicalSkills = [
    { name: 'Python', level: 90, icon: <FaPython />, color: '#3776ab' },
    { name: 'Machine Learning', level: 85, icon: <FaBrain />, color: '#ff6b6b' },
    { name: 'LLM & RAG Building', level: 85, icon: <FaBrain />, color: '#9b59b6' },
    { name: 'Data Science', level: 85, icon: <FaChartBar />, color: '#4ecdc4' },
    { name: 'Backend Development', level: 80, icon: <FaCode />, color: '#2ecc71' },
    { name: 'TensorFlow', level: 75, icon: <FaBrain />, color: '#ff6f00' }
  ];

  const softSkills = [
    { name: 'Communication', icon: <FaComments /> },
    { name: 'Problem Solving', icon: <FaBrain /> },
    { name: 'Critical Thinking', icon: <FaBrain /> },
    { name: 'Presentation', icon: <FaComments /> }
  ];

  const tools = ['Pandas', 'NumPy', 'Scikit-learn', 'OpenCV', 'Power BI', 'Excel', 'LangChain', 'RAG', 'Vector DBs', 'FastAPI', 'REST APIs'];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Skills & Expertise
        </motion.h2>

        <div className="skills-content">
          <div className="technical-skills">
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="skill-item"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="skill-header">
                    <div className="skill-icon" style={{ color: skill.color }}>
                      {skill.icon}
                    </div>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-progress"
                      style={{ background: skill.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="other-skills">
            <div className="soft-skills">
              <h3>Soft Skills</h3>
              <div className="soft-skills-grid">
                {softSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    className="soft-skill-item"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <div className="soft-skill-icon">{skill.icon}</div>
                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="tools-section">
              <h3>Tools & Frameworks</h3>
              <div className="tools-grid">
                {tools.map((tool, index) => (
                  <motion.div
                    key={index}
                    className="tool-tag"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {tool}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
