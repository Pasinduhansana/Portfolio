import { useRef } from "react";
import { useReveal } from "../hooks/useReveal";
import { useAlternatingTimeline } from "../hooks/useGsap";

function TimelineCard({ item, type = "experience" }) {
  return (
    <div className="timeline-card">
      <div className="timeline-card-header">
        <div>
          <h3 className="timeline-card-title">{item.title || item.role}</h3>
          <p className="timeline-card-subtitle">{item.organization || item.company || item.issuer}</p>
        </div>
        <span className="timeline-card-period">{item.period || item.date}</span>
      </div>

      {item.location && (
        <p className="timeline-card-location">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M12 21s-7-4.5-7-11a7 7 0 1 1 14 0c0 6.5-7 11-7 11z" strokeWidth="2" />
            <circle cx="12" cy="10" r="2.5" strokeWidth="2" />
          </svg>
          {item.location}
        </p>
      )}

      {item.highlights && (
        <ul className="timeline-card-list">
          {item.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}

      {type === "certification" && item.credentialId && (
        <p className="timeline-card-meta">ID: {item.credentialId}</p>
      )}
    </div>
  );
}

export default function AnimatedTimeline({
  id,
  label,
  title,
  items,
  type = "experience",
}) {
  const revealRef = useReveal();
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  const spermRef = useRef(null);
  const itemRefs = useRef([]);

  useAlternatingTimeline(sectionRef, progressRef, spermRef, itemRefs);

  return (
    <section id={id} className="timeline-section" ref={sectionRef}>
      <div
        data-parallax="0.12"
        className="parallax-layer timeline-glow"
      />

      <div ref={revealRef} className="timeline-container">
        <p className="reveal section-label">{label}</p>
        <h2 className="reveal reveal-delay-1 section-title">{title}</h2>

        <div className="timeline-alternating">
          <div className="timeline-center">
            <div className="timeline-track-bg" />
            <div ref={progressRef} className="timeline-track-progress" />
            <div ref={spermRef} className="timeline-sperm">
              <svg className="timeline-sperm-tail" viewBox="0 0 20 60" fill="none">
                <path
                  d="M10 0 C14 8, 6 16, 10 24 C14 32, 6 40, 10 48 C14 52, 8 56, 10 60"
                  stroke={`url(#${id}-tailGrad)`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                <defs>
                  <linearGradient id={`${id}-tailGrad`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="timeline-sperm-head" />
            </div>
          </div>

          {items.map((item, i) => (
            <div
              key={item.company || item.title || i}
              ref={(el) => { itemRefs.current[i] = el; }}
              className={`timeline-row ${i % 2 === 0 ? "timeline-row-left" : "timeline-row-right"}`}
            >
              <TimelineCard item={item} type={type} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
