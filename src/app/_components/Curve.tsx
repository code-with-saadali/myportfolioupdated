'use client';
import React, { useEffect, useState } from 'react';
import { motion, cubicBezier } from 'framer-motion';

export default function Curve() {
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    setWindowHeight(window.innerHeight);
    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const initialPath = `M100 0 L200 0 L200 ${windowHeight} L100 ${windowHeight} Q-100 ${windowHeight/2} 100 0`;
  const targetPath = `M100 0 L200 0 L200 ${windowHeight} L100 ${windowHeight} Q100 ${windowHeight/2} 100 0`;

  const easeBezier = cubicBezier(0.76, 0, 0.24, 1);

  const curve = {
    initial: { d: initialPath },
    enter: { 
      d: targetPath, 
      transition: { duration: 1, ease: easeBezier } 
    },
    exit: { 
      d: initialPath, 
      transition: { duration: 0.8, ease: easeBezier } 
    }
  };

  return (
    <svg className="absolute top-0 -left-24 w-24 h-full fill-[#1F2020] stroke-none">
      <motion.path 
        variants={curve} 
        initial="initial" 
        animate="enter" 
        exit="exit"
      />
    </svg>
  );
}
