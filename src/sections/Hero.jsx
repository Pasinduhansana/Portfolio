import { useEffect, useRef, useState } from "react";
import { personal } from "../data/portfolioData";
import Button from "../components/Button";
import { GitHubIcon, ArrowRightIcon } from "../components/Icons";
import { useHeroParallax } from "../hooks/useGsap";

function ParticleCanvas() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const getAccent = () => {
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#f97316";
      const r = parseInt(accent.slice(1, 3), 16);
      const g = parseInt(accent.slice(3, 5), 16);
      const b = parseInt(accent.slice(5, 7), 16);
      return { r, g, b };
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const onMouse = (e) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMouse);

    const count = Math.floor((canvas.width * canvas.height) / 14000);
    particles.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      ox: 0, oy: 0,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
      speed: Math.random() * 0.3 + 0.1,
      angle: Math.random() * Math.PI * 2,
    }));
    particles.current.forEach((p) => { p.ox = p.x; p.oy = p.y; });

    const draw = () => {
      const { r, g, b } = getAccent();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current.forEach((p) => {
        p.angle += 0.003;
        p.ox += Math.cos(p.angle) * p.speed * 0.1;
        p.oy += Math.sin(p.angle) * p.speed * 0.1;
        if (p.ox < 0) p.ox = canvas.width;
        if (p.ox > canvas.width) p.ox = 0;
        if (p.oy < 0) p.oy = canvas.height;
        if (p.oy > canvas.height) p.oy = 0;

        const dx = p.ox - mouse.current.x;
        const dy = p.oy - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120;
          p.x += ((p.ox + (dx / dist) * force * 30) - p.x) * 0.08;
          p.y += ((p.oy + (dy / dist) * force * 30) - p.y) * 0.08;
        } else {
          p.x += (p.ox - p.x) * 0.08;
          p.y += (p.oy - p.y) * 0.08;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${p.opacity})`;
        ctx.fill();
      });

      particles.current.forEach((p, i) => {
        for (let j = i + 1; j < particles.current.length; j++) {
          const q = particles.current[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 90) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${r},${g},${b},${0.06 * (1 - d / 90)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

export default function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Software Engineer", "Full Stack Developer", "ML Engineer", "IoT Systems Builder"];
  const { bgRef, contentRef } = useHeroParallax();

  useEffect(() => {
    let timeout;
    let i = 0;
    let deleting = false;
    let roleIdx = 0;
    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        setTyped(current.slice(0, i + 1));
        i++;
        if (i === current.length) { deleting = true; timeout = setTimeout(tick, 1800); return; }
      } else {
        setTyped(current.slice(0, i - 1));
        i--;
        if (i === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; }
      }
      timeout = setTimeout(tick, deleting ? 45 : 80);
    };
    timeout = setTimeout(tick, 600);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "var(--bg)" }}>
      <ParticleCanvas />

      <div ref={bgRef} className="parallax-layer" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "10%", left: "5%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, var(--hero-glow) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "5%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,146,60,0.06) 0%, transparent 70%)" }} />
      </div>

      <div ref={contentRef} style={{ position: "relative", zIndex: 2, maxWidth: 1280, margin: "0 auto", padding: "120px 24px 0", width: "100%" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--accent-dim)", border: "1px solid var(--accent-glow)", borderRadius: 100, padding: "5px 12px", marginBottom: 32 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} />
          <span style={{ color: "var(--accent)", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em" }}>Available for opportunities</span>
        </div>

        <h1 style={{ fontSize: "clamp(44px, 7vw, 96px)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.03em", color: "var(--text)", marginBottom: 12, maxWidth: 900 }}>
          Pasindu<br />
          <span style={{ background: "var(--gradient-accent)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Hansana.</span>
        </h1>

        <div style={{ fontSize: "clamp(20px, 3vw, 36px)", fontWeight: 300, color: "var(--muted)", marginBottom: 24, minHeight: "1.4em", letterSpacing: "-0.01em" }}>
          {typed}<span style={{ borderRight: "2px solid var(--accent)", marginLeft: 2, animation: "blink 1s step-end infinite" }} />
        </div>

        <p style={{ fontSize: 17, color: "var(--muted)", maxWidth: 560, lineHeight: 1.65, marginBottom: 36 }}>
          {personal.tagline}
        </p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 80 }}>
          <Button href="#work" icon={<ArrowRightIcon size={14} />} iconPosition="right">
            See my work
          </Button>
          <Button href={personal.github} variant="secondary" icon={<GitHubIcon size={15} />} target="_blank" rel="noopener noreferrer">
            GitHub
          </Button>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4, zIndex: 2 }}>
        <span style={{ fontSize: 10, letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, var(--accent), transparent)" }} />
      </div>

      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </section>
  );
}
