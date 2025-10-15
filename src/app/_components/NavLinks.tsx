"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { menuSlide } from "./anim";
import Link from "./Link";
import Curve from "./Curve";

const navItems = [
  { title: "Home", href: "/" },
  { title: "Work", href: "/" },
  { title: "About", href: "/" },
  { title: "Contact", href: "/" },
];

export default function NavLinks() {
  const pathname = usePathname();
  const [selectedIndicator, setSelectedIndicator] = useState(pathname);

  return (
    <motion.div
      variants={menuSlide}
      initial="initial"
      animate="enter"
      exit="exit"
      className="h-screen bg-[#1F2020] fixed max-md:w-[100%] right-0 top-0 text-[#E7E7E7]"
    >
      <div className="box-border h-full p-24 flex flex-col justify-between">
        <div
          onMouseLeave={() => setSelectedIndicator(pathname)}
          className="flex flex-col text-5xl lg:text-6xl gap-3 mt-20 text-[#E7E7E7]"
        >
          {navItems.map((data, index) => (
            <Link
              key={index}
              data={{ ...data, index }}
              isActive={selectedIndicator === data.href}
              setSelectedIndicator={setSelectedIndicator}
            />
          ))}
        </div>
        <div className="w-full justify-between text-xs gap-10 hidden md:flex">
          <a className="cursor-pointer">Awwwards</a>
          <a className="cursor-pointer">Instagram</a>
          <a className="cursor-pointer">Dribble</a>
          <a className="cursor-pointer">LinkedIn</a>
        </div>
      </div>
      <Curve />
    </motion.div>
  );
}
