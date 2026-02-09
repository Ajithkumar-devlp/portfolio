import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaRunning, FaUsers } from 'react-icons/fa';

const Achievements = () => {
  const achievements = [
    {
      icon: <FaUsers />,
      title: 'Department Secretary',
      description: 'Secretary of Department of Artificial Intelligence and Data Science',
      color: '#06b6d4'
    },
    {
      icon: <FaMedal />,
      title: 'State-Level Athlete',
      description: 'Won 2nd place in State Athlete Meet',
      color: '#f97316'
    },
    {
      icon: <FaTrophy />,
      title: 'District Football Player',
      description: 'Represented district in football competitions',
      color: '#3b82f6'
    },
    {
      icon: <FaRunning />,
      title: 'Marathon Enthusiast',
      description: 'Participated in more than 30 marathons',
      color: '#ec4899'
    }
  ];

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Achievements & Leadership
        </motion.h2>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className="achievement-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <div className="achievement-icon" style={{ background: achievement.color }}>
                {achievement.icon}
              </div>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
