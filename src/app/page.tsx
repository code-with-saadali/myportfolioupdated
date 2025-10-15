import About from "./_components/About";
import Footer from "./_components/Footer";
import Hero from "./_components/Hero";
import InfiniteMarquee from "./_components/InfiniteMarquee";
import LenisScroll from "./_components/LenisScroll";
import Navbar from "./_components/Navbar";
import { Projects } from "./_components/Projects";
import SlideImages from "./_components/SlideImages";
import WhatWeDo from "./_components/WhatWeDo";

export default function Home() {
  return (
    <>
      <div className="text-black overflow-hidden">
        <Navbar />
        <LenisScroll />
        <Hero />
        <About />
        <SlideImages />
        <InfiniteMarquee />
        <Projects />
        <WhatWeDo />
        <Footer />
      </div>
    </>
  );
}
