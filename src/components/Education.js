import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
  return (
    <motion.section
      className="section education"
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="section-title"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Education
      </motion.h2>
      <motion.div
        className="education-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="education-item">
          <motion.div
            className="education-icon"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <FaGraduationCap />
          </motion.div>
          <div className="education-details">
            <h3>Shah And Anchor Kutchhi Engineering College</h3>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Education;
