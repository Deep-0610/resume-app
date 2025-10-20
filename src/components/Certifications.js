import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';

const Certifications = () => {
  const certifications = [
    {
      title: 'Microsoft Certified: Azure AI Fundamentals',
      issued: 'March 2024'
    },
    {
      title: 'AWS Certified Cloud Practitioner',
      issued: 'January 2024'
    },
    {
      title: 'Microsoft Certified: JavaScript Developer Associate',
      issued: 'November 2023'
    },
    {
      title: 'AWS Certified Solutions Architect - Associate',
      issued: 'September 2023'
    }
  ];

  return (
    <motion.section
      className="section certifications"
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
        Certifications
      </motion.h2>
      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            className="certification-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
          >
            <motion.div
              className="cert-icon"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <FaCertificate />
            </motion.div>
            <h4 className="cert-title">{cert.title}</h4>
            <p className="cert-issued">Issued: {cert.issued}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Certifications;
