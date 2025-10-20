import React from 'react';
import { motion } from 'framer-motion';

const Summary = () => {
  return (
    <motion.section
      className="section summary"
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
        Summary
      </motion.h2>
      <motion.p
        className="summary-text"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Highly motivated and versatile developer with a strong foundation in both front-end and back-end technologies, alongside a proven passion for Artificial Intelligence and Machine Learning. Adept at competitive programming with a consistent track record of solving complex algorithmic challenges. Eager to apply a broad skill set to develop innovative solutions and contribute to impactful projects.
      </motion.p>
    </motion.section>
  );
};

export default Summary;
