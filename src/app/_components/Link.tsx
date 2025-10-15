'use client';
import { motion } from 'framer-motion';
import NextLink from 'next/link';
import { slide, scale } from './anim';

interface LinkProps {
  data: {
    title: string;
    href: string;
    index: number;
  };
  isActive: boolean;
  setSelectedIndicator: (href: string) => void;
}

export default function Link({ data, isActive, setSelectedIndicator }: LinkProps) {
  const { title, href, index } = data;

  
  const isFirst = index === 0;

  return (
    <motion.div
      className="relative flex items-center group"
      onMouseEnter={() => setSelectedIndicator(href)}
      custom={index}
      variants={slide}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <motion.div
        variants={scale}
        animate={isActive || isFirst ? "open" : "closed"}
        className={`w-2.5 h-2.5 rounded-full absolute -left-8 transition-colors duration-300 
          ${isFirst ? "bg-[#E7E7E7]" : "bg-transparent group-hover:bg-[#E7E7E7] group-hover:translate-x-4 duration-700 "}`}
      />
      <NextLink
        href={href}
        className="text-[#E7E7E7] no-underline font-light group-hover:translate-x-4 duration-500"
      >
        {title}
      </NextLink>
    </motion.div>
  );
}
