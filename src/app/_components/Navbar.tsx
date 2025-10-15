"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Image from "next/image";
import RoundedButton from "./RoundedButton";
import NavLinks from "./NavLinks";

export default function Navbar() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* Optional gradient background for visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent pointer-events-none"></div>

      <div className="flex items-center justify-between px-5 py-6 md:px-[3%] relative z-10">
        <div className="logo">
          <Image
            src="https://ik.imagekit.io/msmrd69gi/Adobe%20Express%20-%20file.png?updatedAt=1760354176989"
            alt="logo"
            width={100}
            height={50}
            className="max-md:w-[100px]"
          />
        </div>

        <div className="flex items-center gap-5">
          <div className="button hidden md:block">
            <RoundedButton>lets talk</RoundedButton>
          </div>

          {/* Menu Toggle */}
          <div
            onClick={() => setIsActive(!isActive)}
            className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#1F2020]/80 cursor-pointer flex items-center justify-center backdrop-blur-sm transition-all duration-300"
          >
            <div
              className={`w-full relative transition-transform duration-300 ${
                isActive ? "rotate-45" : ""
              }`}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2/5 h-px bg-[#E7E7E7] transition-all duration-300">
                <div
                  className={`absolute w-full h-full bg-[#E7E7E7] transition-all duration-300 ${
                    isActive ? "rotate-90" : "-translate-y-1"
                  }`}
                />
                <div
                  className={`absolute w-full h-full bg-[#E7E7E7] transition-all duration-300 ${
                    isActive ? "-rotate-90" : "translate-y-1"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">{isActive && <NavLinks />}</AnimatePresence>
    </div>
  );
}
