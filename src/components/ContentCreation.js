import React from 'react';
import { motion } from 'framer-motion';
import { FaYoutube, FaKaggle } from 'react-icons/fa';

const ContentCreation = () => {
  const contentItems = [
    {
      platform: 'YouTube Channel',
      handle: '@deepchaudhari_06',
      description: 'Create and share content related to programming, AI projects, and technology tutorials. Focused on making complex topics accessible to a broader audience.',
      icon: FaYoutube,
      link: 'https://youtube.com/@deepchaudhari_06'
    },
    {
      platform: 'Kaggle',
      handle: 'deep061006',
      description: 'Participate in data science competitions and share notebooks, contributing to the machine learning community.',
      icon: FaKaggle,
      link: 'https://kaggle.com/deep061006'
    }
  ];

  return (
    <motion.section
      className="section content-creation"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="section-title"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Content Creation & Community
      </motion.h2>
      <div className="content-grid">
        {contentItems.map((item, index) => (
          <motion.div
            key={item.platform}
            className="content-card"
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
          >
            <motion.div
              className="content-icon"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <item.icon />
            </motion.div>
            <div className="content-details">
              <h4 className="content-platform">{item.platform}: {item.handle}</h4>
              <p className="content-description">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default ContentCreation;
