import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Summary from './components/Summary';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import Certifications from './components/Certifications';
import ContentCreation from './components/ContentCreation';
import Education from './components/Education';
import './App.css';

function App() {
  return (
    <div className="App">
      <Canvas className="canvas">
        <Stars radius={300} depth={60} count={20000} factor={7} saturation={0} fade />
      </Canvas>
      <motion.div
        className="content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Header />
        <Summary />
        <Skills />
        <Projects />
        <CompetitiveProgramming />
        <Certifications />
        <ContentCreation />
        <Education />
      </motion.div>
    </div>
  );
}

export default App;
