"use client";
import { useRef, useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(videoRef.current, {
        yPercent: 55,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    const section = containerRef.current;
    if (!cursor || !section) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0 });

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out",
      });
    };

    const enter = () =>
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
    const leave = () =>
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3 });

    section.addEventListener("mousemove", moveCursor);
    section.addEventListener("mouseenter", enter);
    section.addEventListener("mouseleave", leave);

    return () => {
      section.removeEventListener("mousemove", moveCursor);
      section.removeEventListener("mouseenter", enter);
      section.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[71vh] overflow-hidden cursor-none bg-black"
    >
      <div className="absolute inset-0 z-0 will-change-transform">
        <video
          ref={videoRef}
          src="https://dl.dropboxusercontent.com/scl/fi/egepxw733ede2useevnrd/Freshly-Baked-Reel-UPD3-Full.mp4?rlkey=snyx72shlmwf630p7ona9lvf6&st=nfconfpp"
          className="w-full h-full object-cover opacity-80"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-50 pointer-events-none mix-blend-difference"
      >
        <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md shadow-xl flex items-center justify-center">
          <FaArrowRight className="text-black text-2xl"/>
        </div>
      </div>
    </section>
  );
}
