import { personal } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import Button from "../components/Button";
import { MailIcon, LinkedInIcon, DownloadIcon } from "../components/Icons";
import cvUrl from "../data/Pasindu_Hansana_CV.pdf";

export default function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" ref={ref} style={{ padding: "120px 0", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div className="reveal" style={{ position: "relative", borderRadius: 20, border: "1px solid var(--border)", background: "var(--surface)", padding: "64px 48px", overflow: "hidden", textAlign: "center" }}>
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 300, borderRadius: "50%", background: "radial-gradient(ellipse, var(--hero-glow) 0%, transparent 70%)", pointerEvents: "none" }} />

          <p className="reveal section-label">Get in touch</p>
          <h2 className="reveal reveal-delay-1" style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", lineHeight: 1.1, marginBottom: 16 }}>
            Let's build something<br />
            <span style={{ background: "var(--gradient-accent)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>that matters.</span>
          </h2>
          <p className="reveal reveal-delay-2" style={{ fontSize: 15, color: "var(--muted)", maxWidth: 480, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Open to full-time roles, freelance contracts, and research collaborations.
          </p>

          <div className="reveal reveal-delay-3" style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
            <Button href={`mailto:${personal.email}`} icon={<MailIcon size={14} />}>
              {personal.email}
            </Button>
            <Button href={personal.linkedin} variant="secondary" icon={<LinkedInIcon size={14} />} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </Button>
            <Button href={cvUrl} download="Pasindu_Hansana_CV.pdf" variant="secondary" icon={<DownloadIcon size={14} />}>
              Download CV
            </Button>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 40, flexWrap: "wrap", gap: 16 }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>© 2026 Pasindu Hansana. All rights reserved.</span>
          <div style={{ display: "flex", gap: 20 }}>
            {[["GitHub", personal.github], ["LinkedIn", personal.linkedin]].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: 12, color: "var(--muted)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => { e.target.style.color = "var(--accent)"; }}
                onMouseLeave={(e) => { e.target.style.color = "var(--muted)"; }}
              >{label}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
