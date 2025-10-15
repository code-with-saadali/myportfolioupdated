'use client';
import React, { useEffect, useRef, ReactNode } from 'react';
import gsap from 'gsap';
import Magnetic from './Magnetic';
import { motion, HTMLMotionProps } from 'framer-motion';

interface RoundedButtonProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  children: ReactNode;
  backgroundColor?: string;
}

export default function RoundedButton({
  children,
  backgroundColor = "linear-gradient(135deg, #1F2020, #2A2B2B)",
  ...attributes
}: RoundedButtonProps) {
  const circle = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    timeline.current = gsap.timeline({ paused: true });
    timeline.current
      .to(circle.current, {
        top: "-20%",
        width: "160%",
        duration: 0.45,
        ease: "power3.out",
      }, "enter")
      .to(circle.current, {
        top: "-160%",
        width: "130%",
        duration: 0.35,
        ease: "power3.inOut",
      }, "exit");
  }, []);

  const handleEnter = () => timeline.current?.tweenFromTo("enter", "exit");
  const handleLeave = () => timeline.current?.play();

  return (
    <Magnetic>
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="relative flex items-center justify-center cursor-pointer
                   rounded-3xl border border-white/10 px-8 py-3 overflow-hidden 
                   backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.25)] bg-white
                   hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-all duration-300 group"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        {...attributes}
      >
        <span className="relative z-10 uppercase tracking-wide text-sm font-semibold text-black
                         transition-colors duration-300 group-hover:text-white">
          {children}
        </span>

        <div
          ref={circle}
          style={{ background: backgroundColor, filter: 'brightness(1.2)' }}
          className="absolute w-full h-[150%] rounded-full top-full"
        />
      </motion.div>
    </Magnetic>
  );
}
