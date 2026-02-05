import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Download, ArrowDown, Code2, Palette, Cpu } from "lucide-react";

const Hero = ({ portfolioData }) => {
  const canvasRef = useRef(null);

  // Animated particles background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(34, 211, 238, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });
      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 border border-cyan-500/20 rounded-lg"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-40 h-40 border border-blue-500/20"
          animate={{
            rotate: [0, -360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block"
          >
            <div className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm uppercase tracking-wider font-medium">
              Full-Stack Developer
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
          >
            <span className="text-white">Pasindu</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Hansana</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-gray-400 text-base max-w-lg leading-relaxed"
          >
            Creating innovative digital solutions with modern technologies. Specializing in web development, UI/UX design, and bringing ideas to life
            through clean, efficient code.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            {portfolioData?.resumeUrl && (
              <a
                href={portfolioData.resumeUrl}
                download
                className="group px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-md hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-2 font-medium text-sm"
              >
                <Download size={16} className="group-hover:animate-bounce" />
                Download CV
              </a>
            )}
            <button
              onClick={() => scrollToSection("projects")}
              className="px-6 py-2.5 bg-white/5 backdrop-blur-sm text-white rounded-md hover:bg-white/10 transition-all duration-300 font-medium text-sm"
            >
              View Projects
            </button>
          </motion.div>
        </motion.div>

        {/* Right Content - Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          {/* Isometric Developer Illustration */}
          <div className="relative w-full h-[500px] flex items-center justify-center">
            {/* Main dev figure */}
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              {/* Desk */}
              <div className="relative">
                <div className="w-72 h-48 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border-2 border-cyan-500/50 rounded-lg backdrop-blur-sm transform perspective-1000 rotate-y-12">
                  {/* Laptop */}
                  <div className="absolute top-8 left-12 w-40 h-24 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-2xl border border-cyan-500/30">
                    {/* Screen */}
                    <div className="absolute inset-2 bg-gradient-to-br from-cyan-500/20 to-blue-600/30 rounded">
                      {/* Code lines */}
                      <div className="p-2 space-y-1">
                        <div className="h-1 bg-cyan-400/50 w-3/4 rounded"></div>
                        <div className="h-1 bg-blue-400/50 w-1/2 rounded"></div>
                        <div className="h-1 bg-purple-400/50 w-2/3 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating tech icons */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-10 right-10"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg border border-cyan-500/50 flex items-center justify-center backdrop-blur-sm">
                <Code2 className="w-10 h-10 text-cyan-400" />
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute top-32 left-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-500/50 flex items-center justify-center backdrop-blur-sm">
                <Palette className="w-8 h-8 text-purple-400" />
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 3, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-20 right-20"
            >
              <div className="w-18 h-18 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg border border-blue-500/50 flex items-center justify-center backdrop-blur-sm p-4">
                <Cpu className="w-10 h-10 text-blue-400" />
              </div>
            </motion.div>

            {/* Floating text labels */}
            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-20 left-20 px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded text-cyan-400 text-xs font-mono backdrop-blur-sm"
            >
              HTML
            </motion.div>

            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute top-40 right-4 px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded text-blue-400 text-xs font-mono backdrop-blur-sm"
            >
              CSS
            </motion.div>

            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
                y: [0, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-32 left-8 px-3 py-1 bg-purple-500/20 border border-purple-500/50 rounded text-purple-400 text-xs font-mono backdrop-blur-sm"
            >
              React
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.button
          onClick={() => scrollToSection("about")}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
        >
          <span className="text-sm uppercase tracking-wider">Scroll</span>
          <ArrowDown size={20} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
