import { useNavigate } from "react-router-dom";
import { projects } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { ArrowRightIcon } from "../components/Icons";
import Button from "../components/Button";

export default function Work() {
  const navigate = useNavigate();
  const ref = useReveal();

  const featured = projects.filter((p) => p.featured);

  const spanCycle = ["project-card-featured", "project-card-regular", "project-card-half", "project-card-half"];
  const layout = featured.map((_, i) => ({
    span: spanCycle[i % spanCycle.length],
    idx: i,
  }));

  return (
    <section id="work" className="work-section" ref={ref}>
      <div
        data-parallax="0.12"
        className="parallax-layer"
        style={{
          position: "absolute",
          right: "-8%",
          top: "15%",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--hero-glow) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 20 }}>
          <div>
            <p className="reveal section-label">Selected Work</p>
            <h2 className="reveal reveal-delay-1 section-title" style={{ marginBottom: 0 }}>Things I've built.</h2>
          </div>
          <p className="reveal reveal-delay-2" style={{ fontSize: 14, color: "var(--muted)", maxWidth: 300, lineHeight: 1.7 }}>
            Production systems, published research, and real-world tools.
          </p>
        </div>

        <div className="project-grid">
          {layout.map(({ span, idx }, i) => {
            const proj = featured[idx];
            if (!proj) return null;
            return (
              <article
                key={proj.id}
                className={`reveal reveal-delay-${(i % 4) + 1} project-card ${span}`}
                onClick={() => navigate(`/projects/${proj.id}`)}
              >
                <div className="project-card-image">
                  <img src={proj.cover} alt={proj.title} loading="lazy" />
                </div>
                <div className="project-card-overlay" />
                <div className="project-card-content">
                  <div className="project-card-meta">
                    <span className="project-card-year">{proj.year}</span>
                    <span
                      className="project-card-tag"
                      style={{ background: `${proj.accent}22`, color: proj.accent, border: `1px solid ${proj.accent}33` }}
                    >
                      {proj.tag}
                    </span>
                  </div>
                  <h3 className="project-card-title">{proj.title}</h3>
                  <p className="project-card-subtitle">{proj.subtitle}</p>
                  <div className="project-card-tech">
                    {proj.tech.slice(0, 3).map((t) => <span key={t}>{t}</span>)}
                    {proj.tech.length > 3 && <span>+{proj.tech.length - 3}</span>}
                  </div>
                  <div className="project-card-action">
                    View project <ArrowRightIcon size={14} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {projects.length > featured.length && (
          <div className="reveal reveal-delay-3" style={{ textAlign: "center", marginTop: 40 }}>
            <Button to="/projects" variant="secondary" icon={<ArrowRightIcon size={14} />} iconPosition="right">
              View All Projects
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
