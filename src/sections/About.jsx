import { about, skills } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" ref={ref} style={{ padding: "120px 0", borderTop: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
      <div
        data-parallax="0.2"
        className="parallax-layer"
        style={{ position: "absolute", right: "-10%", top: "20%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, var(--hero-glow) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }}
      />

      <div className="site-container" style={{ position: "relative", zIndex: 1 }}>
        <div className="about-grid">

          <div>
            <p className="reveal" style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 16 }}>About</p>
            <h2 className="reveal reveal-delay-1" style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, color: "var(--text)", marginBottom: 28 }}>
              {about.headline}
            </h2>
            <p className="reveal reveal-delay-2" style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.75, marginBottom: 20 }}>{about.bio}</p>
            <p className="reveal reveal-delay-3" style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.75 }}>{about.bio2}</p>
          </div>

          <div id="skills">
            <p className="reveal" style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 24 }}>Technical Stack</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {Object.entries(skills).map(([cat, items], i) => (
                <div key={cat} className={`reveal reveal-delay-${i % 4 + 1}`}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>{cat}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {items.map(item => (
                      <span key={item} style={{
                        fontSize: 13, fontWeight: 500, padding: "6px 14px", borderRadius: 10,
                        background: "var(--surface)", border: "1px solid var(--border)",
                        color: "var(--text)", transition: "all 0.25s ease", cursor: "default"
                      }}
                        onMouseEnter={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.color = "var(--accent)"; e.target.style.background = "var(--accent-dim)"; }}
                        onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--text)"; e.target.style.background = "var(--surface)"; }}
                      >{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start}@media(max-width:1100px){.about-grid{gap:48px}}@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
    </section>
  );
}
