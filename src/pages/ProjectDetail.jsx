import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { projects } from "../data/portfolioData";
import Button from "../components/Button";
import ArchitectureCanvas from "../components/ArchitectureCanvas";
import { useReveal } from "../hooks/useReveal";
import { gsap } from "../hooks/useGsap";
import { ArrowLeftIcon, ArrowRightIcon, ExternalIcon, CloseIcon } from "../components/Icons";

function ResourceLightbox({ item, type, onClose }) {
  if (!item) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <Button
          variant="icon"
          onClick={onClose}
          className="lightbox-close"
          aria-label="Close"
        >
          <CloseIcon size={16} />
        </Button>

        {type === "video" ? (
          /\.gif($|\?)/i.test(item.url) ? (
            <img src={item.url} alt={item.caption} className="lightbox-image" />
          ) : (
            <div className="lightbox-video">
              <iframe
                src={item.url}
                title={item.caption}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )
        ) : (
          <img src={item.url} alt={item.caption} className="lightbox-image" />
        )}

        {item.caption && <p className="lightbox-caption">{item.caption}</p>}
      </div>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const proj = projects.find((p) => p.id === id);
  const revealRef = useReveal();
  const heroBgRef = useRef(null);
  const heroContentRef = useRef(null);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  useEffect(() => {
    if (!proj) return;
    const ctx = gsap.context(() => {
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          y: 100,
          ease: "none",
          scrollTrigger: { trigger: heroBgRef.current, start: "top top", end: "bottom top", scrub: true },
        });
      }
      if (heroContentRef.current) {
        gsap.from(heroContentRef.current.children, {
          opacity: 0,
          y: 36,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.15,
        });
      }
    });
    return () => ctx.revert();
  }, [proj]);

  if (!proj) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, paddingTop: 80 }}>
        <p style={{ fontSize: 16, color: "var(--muted)" }}>Project not found.</p>
        <Button href="/" variant="secondary" icon={<ArrowLeftIcon size={14} />}>Back home</Button>
      </div>
    );
  }

  const paragraphs = proj.description.split("\n\n").filter(Boolean);
  const hasCeoOverview = Boolean(proj.problem && proj.solution);
  const resources = proj.resources || { images: [], videos: [] };
  const hasResources = resources.images.length > 0 || resources.videos.length > 0;
  const idx = projects.findIndex((p) => p.id === id);
  const prev = projects[idx - 1];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {lightbox && <ResourceLightbox item={lightbox.item} type={lightbox.type} onClose={() => setLightbox(null)} />}

      <div className="proj-hero">
        <div ref={heroBgRef} className="proj-hero-bg parallax-layer">
          <img src={proj.cover} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 1 }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, ${proj.color}ee 0%, var(--bg) 78%)` }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 180, background: "linear-gradient(transparent, var(--bg))" }} />
        </div>

        <div ref={heroContentRef} className="proj-hero-content">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10, fontWeight: 600, padding: "4px 12px", borderRadius: 8, background: `${proj.accent}22`, color: proj.accent, letterSpacing: "0.06em" }}>{proj.tag}</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{proj.type}</span>
          </div>

          <h1 style={{ fontSize: "clamp(34px, 6vw, 68px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 12, maxWidth: 780 }}>{proj.title}</h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 20px)", color: "rgba(255,255,255,0.55)", fontWeight: 300, maxWidth: 560, lineHeight: 1.5 }}>{proj.subtitle}</p>

          <div className="proj-stats-bar">
            {[["Year", proj.year], ["Role", proj.role], ["Stack", proj.tech.slice(0, 2).join(", ")]].map(([label, value]) => (
              <div key={label}>
                <p className="proj-stat-label">{label}</p>
                <p className="proj-stat-value">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div ref={revealRef} className="proj-body ">
        <div className="proj-grid">
          <div>
            <p className="reveal section-label">Overview</p>
            {hasCeoOverview ? (
              <div className="reveal reveal-delay-1 ceo-overview">
                <div className="ceo-card ceo-card-problem">
                  <p className="ceo-card-label">The Problem</p>
                  <p className="ceo-card-text">{proj.problem}</p>
                </div>
                <div className="ceo-card ceo-card-solution">
                  <p className="ceo-card-label">The Solution</p>
                  <p className="ceo-card-text">{proj.solution}</p>
                </div>
              </div>
            ) : (
              <div className="reveal reveal-delay-1" style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 56 }}>
                {paragraphs.map((p, i) => (
                  <p key={i} style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.85 }}>{p}</p>
                ))}
              </div>
            )}

            <div className="reveal reveal-delay-2">
              <p className="section-label" style={{ marginBottom: 20 }}>Key Highlights</p>
              <div className="proj-highlights">
                {proj.highlights.map((h, i) => (
                  <div key={i} className="proj-highlight-item">
                    <span style={{ width: 26, height: 26, borderRadius: 8, background: "var(--accent-dim)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="11" height="11" fill="none" stroke="var(--accent)" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    <span style={{ fontSize: 13, color: "var(--text)", fontWeight: 500, lineHeight: 1.55 }}>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="proj-sidebar reveal reveal-delay-3">
            <div className="proj-meta-card">
              <p className="proj-meta-label">My Role</p>
              <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{proj.role}</p>
            </div>

            {proj.team && (
              <div className="proj-meta-card">
                <p className="proj-meta-label">Team / Client</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {proj.team.map((m) => (
                    <div key={m} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: "var(--text)" }}>{m}</span>
                    </div>
                  ))}
                </div>
                {proj.supervisor && <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 12, lineHeight: 1.6 }}>{proj.supervisor}</p>}
              </div>
            )}

            <div className="proj-meta-card">
              <p className="proj-meta-label">Tech Stack</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {proj.tech.map((t) => (
                  <span key={t} style={{ fontSize: 11, fontWeight: 500, padding: "4px 10px", borderRadius: 6, background: "var(--bg)", color: "var(--text)" }}>{t}</span>
                ))}
              </div>
            </div>

            <Button onClick={() => navigate("/projects")} variant="secondary" className="btn-full" icon={<ExternalIcon size={13} />}>
              View all projects
            </Button>
          </div>
        </div>

        {proj.architecture && (
          <div className="reveal arch-section">
            <p className="section-label">System Architecture</p>
            <h2 style={{ fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", marginBottom: 8 }}>
              How it fits together
            </h2>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 28, maxWidth: 640, lineHeight: 1.7 }}>
              {proj.architecture.blurb ||
                "Every node and connection below reflects the live implementation — hover a node for details."}
            </p>
            <ArchitectureCanvas data={proj.architecture} accent={proj.accent} />
          </div>
        )}

        {hasResources && (
          <div className="reveal" style={{ marginTop: 80, paddingTop: 56, borderTop: "1px solid var(--border)" }}>
            <p className="section-label">Project Resources</p>
            <h2 style={{ fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", marginBottom: 32 }}>
              Screenshots & demos
            </h2>

            {resources.images.length > 0 && (
              <div style={{ marginBottom: resources.videos.length > 0 ? 32 : 0 }}>
                <p className="proj-meta-label" style={{ marginBottom: 14 }}>Images</p>
                <div className="proj-resource-grid">
                  {resources.images.map((img, i) => (
                    <div key={i} className="proj-resource-item" onClick={() => setLightbox({ item: img, type: "image" })}>
                      <img src={img.url} alt={img.caption} loading="lazy" />
                      {img.caption && <div className="proj-resource-caption">{img.caption}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resources.videos.length > 0 && (
              <div>
                <p className="proj-meta-label" style={{ marginBottom: 14 }}>Videos</p>
                <div className="proj-resource-grid">
                  {resources.videos.map((vid, i) => (
                    <div key={i} className="proj-resource-item" onClick={() => setLightbox({ item: vid, type: "video" })}>
                      <div className="proj-video-thumb">
                        <img src={vid.thumbnail} alt={vid.caption} loading="lazy" />
                        <div className="proj-video-play">
                          <div className="proj-video-play-icon">
                            <svg width="16" height="16" fill="#fff" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                          </div>
                        </div>
                      </div>
                      {vid.caption && <div className="proj-resource-caption">{vid.caption}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="proj-nav-row reveal">
          {prev ? (
            <Button to={`/projects/${prev.id}`} variant="ghost" icon={<ArrowLeftIcon size={14} />}>
              {prev.title}
            </Button>
          ) : <span />}
          {next && (
            <Button to={`/projects/${next.id}`} variant="ghost" icon={<ArrowRightIcon size={14} />} iconPosition="right">
              {next.title}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
