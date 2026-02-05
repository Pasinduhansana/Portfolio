import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./layout/Header";
import HeroModern from "./sections/HeroModern";
import AboutModern from "./sections/AboutModern";
import SkillsModern from "./sections/SkillsModern";
import ProjectsModern from "./sections/ProjectsModern";
import ContactModern from "./sections/ContactModern";
import Footer from "./layout/Footer";

const ModernPortfolio = ({ portfolioData, onSwitchToRetro, onSwitchToTerminal }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 },
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#1a1f35] via-[#1e2439] to-[#0f1419]">
      {/* Animated gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "10%", left: "10%" }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ bottom: "10%", right: "10%" }}
        />
      </div>

      {/* Custom cursor effect */}
      <motion.div
        className="fixed w-8 h-8 border-2 border-cyan-400/50 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: cursorPosition.x - 16,
          y: cursorPosition.y - 16,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200,
        }}
      />

      <Header portfolioData={portfolioData} />

      <main className="relative z-10">
        <HeroModern portfolioData={portfolioData} />
        <AboutModern portfolioData={portfolioData} />
        <SkillsModern portfolioData={portfolioData} />
        <ProjectsModern portfolioData={portfolioData} />
        <ContactModern portfolioData={portfolioData} />
      </main>

      <Footer portfolioData={portfolioData} />

      {/* Mode switcher */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 right-8 z-50 flex flex-col gap-3"
      >
        <button
          onClick={onSwitchToRetro}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-sm font-medium"
        >
          Retro Mode
        </button>
        <button
          onClick={onSwitchToTerminal}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 text-sm font-medium"
        >
          Terminal Mode
        </button>
      </motion.div>
    </div>
  );
};

export default ModernPortfolio;
