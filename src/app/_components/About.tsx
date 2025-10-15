"use client";

import Image from "next/image";
import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // 🧩 Media data for mapping
  const mediaRows: {
    type: "image" | "video";
    src: string;
    alt: string;
    height: string;
  }[][] = [
    [
      {
        type: "image",
        src: "https://ik.imagekit.io/msmrd69gi/trdjKu5XeyAv4pQ7oyFPOUrTdGI.jpg?updatedAt=1760443361109",
        alt: "Creative team working",
        height: "500px",
      },
      {
        type: "image",
        src: "https://ik.imagekit.io/msmrd69gi/lbkGrtYuCtvKqtFRjfmoG92OxTE.avif?updatedAt=1760443360787",
        alt: "Brand design in progress",
        height: "800px",
      },
    ],
    [
      {
        type: "video",
        src: "https://ik.imagekit.io/msmrd69gi/S28nUfUVoXukFA6ijDWvPozUhFc.mp4?updatedAt=1760444047169",
        alt: "Studio work video",
        height: "500px",
      },
      {
        type: "image",
        src: "https://ik.imagekit.io/msmrd69gi/oILfn31IrSrRODRBxpFyXoenaY4.jpg?updatedAt=1760443361052",
        alt: "Creative workspace",
        height: "800px",
      },
    ],
  ];

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Animate media items
      const elements = gsap.utils.toArray<HTMLElement>(".media-item");
      elements.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            delay: i * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-20 px-5 md:px-[8%] overflow-hidden"
    >
      {/* Section heading */}
      <div ref={textRef} className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-5xl md:text-7xl font-extrabold uppercase">
          We build and grow brands
        </h1>
        <p className="font-bold mt-4 text-lg .saans">
          Advertising & Branding Agency
        </p>
      </div>

      {/* Media Rows */}
      {mediaRows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="flex flex-col md:flex-row gap-10 py-10"
        >
          {row.map((item, itemIndex) => (
            <div
              key={itemIndex}
              className="media-item relative w-full md:w-[50%] overflow-hidden"
            >
              {item.type === "image" ? (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1800}
                  height={1800}
                  className="object-cover w-full hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ height: item.height }}
                />
              ) : (
                <video
                  src={item.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="object-cover w-full hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ height: item.height }}
                />
              )}
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
