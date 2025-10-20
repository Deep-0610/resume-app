import React from 'react';
import { motion } from 'framer-motion';
import { FaCode } from 'react-icons/fa';

const CompetitiveProgramming = () => {
  return (
    <motion.section
      className="section competitive-programming"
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
        Competitive Programming
      </motion.h2>
      <motion.div
        className="programming-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="programming-item">
          <motion.div
            className="platform-icon"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <FaCode />
          </motion.div>
          <div className="programming-details">
            <h3>LeetCode</h3>
            <p>Actively solve a wide range of algorithmic problems, from easy to hard difficulty. Consistently improving problem-solving skills and knowledge of data structures and algorithms.</p>
            <p className="profile-link">Profile: J1f2mhayRF</p>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default CompetitiveProgramming;
