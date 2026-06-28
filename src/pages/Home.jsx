import { useEffect, useRef } from "react";
import Hero from "../sections/Hero";
import Work from "../sections/Work";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Certifications from "../sections/Certifications";
import Contact from "../sections/Contact";
import { useSectionParallax } from "../hooks/useGsap";

export default function Home() {
  const glowRef = useRef(null);
  useSectionParallax();

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const fn = (e) => { el.style.left = e.clientX + "px"; el.style.top = e.clientY + "px"; };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  return (
    <>
      <div ref={glowRef} className="cursor-glow" />
      <Hero />
      <Work />
      <About />
      <Experience />
      <Certifications />
      <Contact />
    </>
  );
}
