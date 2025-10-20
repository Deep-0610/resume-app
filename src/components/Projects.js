import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const aiProjects = [
    {
      title: 'Fake-News-Detection-Model',
      description: 'Developed a machine learning model to classify news articles as real or fake. Implemented NLP techniques for text preprocessing and utilized a classification algorithm to achieve high accuracy in detecting misinformation.'
    },
    {
      title: 'Credit-Card-Fraud-Detection',
      description: 'Built a model to identify fraudulent credit card transactions using a dataset of financial records. Explored various anomaly detection techniques to minimize false positives and effectively flag suspicious activity.'
    },
    {
      title: 'Stock-Market-Prediction',
      description: 'Created a time-series forecasting model to predict stock price movements. Leveraged historical stock data and applied deep learning techniques (LSTMs) to capture market trends.'
    },
    {
      title: 'AI-Virtual-Painter',
      description: 'An innovative computer vision project that allows users to draw on a screen in real-time using hand gestures, captured through a webcam.'
    }
  ];

  const webProjects = [
    {
      title: 'Language-Translator',
      description: 'A web-based application that translates text between multiple languages. Built with a clean front-end interface and integrated with a translation API.'
    },
    {
      title: 'Live-Weather-App',
      description: 'A responsive weather application that provides real-time weather data for any location. Fetches data from a weather API and displays it in a user-friendly format.'
    },
    {
      title: 'Online-Code-Editor',
      description: 'A browser-based code editor with syntax highlighting for multiple languages. A practical tool for writing and testing code snippets on the fly.'
    },
    {
      title: 'E-commerce-Website',
      description: 'A full-featured e-commerce platform with product listings, a shopping cart, and user authentication.'
    }
  ];

  return (
    <motion.section
      className="section projects"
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
        Projects (GitHub Portfolio)
      </motion.h2>

      <motion.div
        className="project-category"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="category-title">AI & Machine Learning</h3>
        <div className="project-grid">
          {aiProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
            >
              <h4 className="project-title">{project.title}</h4>
              <p className="project-description">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="project-category"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="category-title">Software & Web Development</h3>
        <div className="project-grid">
          {webProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
            >
              <h4 className="project-title">{project.title}</h4>
              <p className="project-description">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Projects;
