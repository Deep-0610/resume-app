import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaCode, FaKaggle, FaLinkedin, FaYoutube, FaTwitter } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const Header = () => {
  return (
    <motion.header
      className="header"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="header-content">
        <motion.h1
          className="name"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Deep Chaudhari
        </motion.h1>
        <motion.p
          className="title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Full-Stack & AI Developer | Competitive Programmer | Content Creator
        </motion.p>
        <motion.div
          className="contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="contact-item">
            <MdEmail className="icon" />
            <span>deepsc0606@gmail.com</span>
          </div>
        </motion.div>
        <motion.div
          className="social-links"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <motion.a
            href="https://github.com/Deep-0610"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href="https://leetcode.com/J1f2mhayRF"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FaCode />
          </motion.a>
          <motion.a
            href="https://kaggle.com/deep061006"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FaKaggle />
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/deep-chaudhari"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FaLinkedin />
          </motion.a>
          <motion.a
            href="https://youtube.com/@deepchaudhari_06"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FaYoutube />
          </motion.a>
          <motion.a
            href="https://twitter.com/de0e6p0610"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FaTwitter />
          </motion.a>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
