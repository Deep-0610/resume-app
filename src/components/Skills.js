import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Python', 'JavaScript', 'C++', 'SQL']
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['React', 'Node.js', 'Express', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy']
    },
    {
      title: 'Databases',
      skills: ['MongoDB', 'MySQL']
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'Docker', 'AWS', 'Google Cloud Platform', 'VS Code']
    },
    {
      title: 'AI/ML',
      skills: ['Natural Language Processing (NLP)', 'Computer Vision', 'Deep Learning', 'Generative AI']
    }
  ];

  return (
    <motion.section
      className="section skills"
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="section-title"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Technical Skills
      </motion.h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            className="skill-category"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="category-title">{category.title}:</h3>
            <div className="skill-tags">
              {category.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  className="skill-tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (index * 0.1) + (skillIndex * 0.05), duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, backgroundColor: '#4a90e2' }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Skills;
