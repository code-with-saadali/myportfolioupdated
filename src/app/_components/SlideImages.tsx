"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";


const slider1 = [
  {
    color: "#e3e5e7",
    src: "https://ik.imagekit.io/msmrd69gi/nchbh9ejz77mm0k9yyb3qi2gwds4v8i7.webp?updatedAt=1754396964126",
  },
  {
    color: "#d6d7dc",
    src: "https://ik.imagekit.io/msmrd69gi/xjvj6rsogpb942wellqd86l82m278h8s.webp?updatedAt=1754392735036",
  },
  {
    color: "#e3e3e3",
    src: "https://ik.imagekit.io/msmrd69gi/rv7lfanov5rouyyuc7fumitcunzjyb1l.webp?updatedAt=1754392734745",
  },
  {
    color: "#21242b",
    src: "https://ik.imagekit.io/msmrd69gi/ej7a7rpmqjtwwu7a0ovzcxqhcxg2j7r1.webp?updatedAt=1754396963971",
  },
];

const slider2 = [
  {
    color: "#d4e3ec",
    src: "https://ik.imagekit.io/msmrd69gi/ia5dckhuxz6gs033g4bnfcb70rdsdere.webp?updatedAt=1754392732540",
  },
  {
    color: "#e5e0e1",
    src: "https://ik.imagekit.io/msmrd69gi/6gqdtl1c3dbns6k4yux18xq1cs1a2ftn.webp?updatedAt=1754392727682",
  },
  {
    color: "#d7d4cf",
    src: "https://ik.imagekit.io/msmrd69gi/0sj2q5fa1t7s79jxflwq189q2hfz16do.webp?updatedAt=1754392727939",
  },
  {
    color: "#e1dad6",
    src: "https://ik.imagekit.io/msmrd69gi/dev5du5wbfl1vpzxmsts3t20seei22of.webp?updatedAt=1754392727765",
  },
];

export default function SlideImages() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  // Parallax X-axis scroll
  const x1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const height = useTransform(scrollYProgress, [0, 0.9], [50, 0]);

  return (
    <div
      ref={container}
      className="flex flex-col gap-[3vw] relative mt-[200px] bg-white z-10 overflow-hidden"
    >
      {/* 🔹 First Slider */}
      <motion.div
        style={{ x: x1 }}
        className="flex relative gap-[3vw] w-[120vw] left-[-10vw]"
      >
        {slider1.map((project, index) => (
          <div
            key={index}
            className="w-1/4 h-[20vw] flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: project.color }}
          >
            <div className="relative w-4/5 h-4/5 hover:scale-105 transition-transform duration-500 ease-out">
              <Image
                fill
                alt={`slider1-image-${index}`}
                src={project.src}
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </motion.div>

      {/* 🔹 Second Slider */}
      <motion.div
        style={{ x: x2 }}
        className="flex relative gap-[3vw] w-[120vw] left-[-10vw]"
      >
        {slider2.map((project, index) => (
          <div
            key={index}
            className="w-1/4 h-[20vw] flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: project.color }}
          >
            <div className="relative w-4/5 h-4/5 hover:scale-105 transition-transform duration-500 ease-out">
              <Image
                fill
                alt={`slider2-image-${index}`}
                src={project.src}
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div style={{ height }} className="relative mt-[100px]">
        <div className="h-[1550%] w-[120%] left-[-10%] rounded-b-[50%] bg-white z-10 absolute shadow-[0px_60px_50px_rgba(0,0,0,0.748)]"></div>
      </motion.div>
    </div>
  );
}
