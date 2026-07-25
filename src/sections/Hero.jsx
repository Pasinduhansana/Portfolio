import { personal } from "../data/portfolioData";
import Button from "../components/Button";
import { GitHubIcon, ArrowRightIcon, LinkedInIcon } from "../components/Icons";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-bg">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
      </div>

      <div className="hero-content">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">{personal.role}</span>
            </div>

            <h1 className="hero-name">{personal.name}</h1>

            <p className="hero-headline">{personal.headline}</p>

            <p className="hero-tagline">{personal.tagline}</p>

            <div className="hero-stats">
              {personal.stats.map((stat, i) => (
                <div key={i} className="hero-stat">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-actions">
              <Button href="#work" icon={<ArrowRightIcon size={14} />} iconPosition="right">
                View my work
              </Button>
              <Button href={personal.github} variant="secondary" icon={<GitHubIcon size={15} />} target="_blank" rel="noopener noreferrer">
                GitHub
              </Button>
              <Button href={personal.linkedin} variant="ghost" icon={<LinkedInIcon size={15} />} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </Button>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card">
              <div className="hero-card-header">
                <span className="hero-card-dot" />
                <span className="hero-card-status">Open for opportunities</span>
              </div>

              <div className="hero-card-body">
                <div className="hero-card-section">
                  <span className="hero-card-section-icon">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                  </span>
                  <div>
                    <span className="hero-card-section-label">Current Focus</span>
                    <p className="hero-card-section-text">FinTech payments &amp; AI-powered disaster response research</p>
                  </div>
                </div>

                <div className="hero-card-divider" />

                <div className="hero-card-section">
                  <span className="hero-card-section-icon">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </span>
                  <div>
                    <span className="hero-card-section-label">Location</span>
                    <p className="hero-card-section-text">Sri Lanka &middot; Remote-ready</p>
                  </div>
                </div>

                <div className="hero-card-divider" />

                <div className="hero-card-values">
                  <span className="hero-card-section-label" style={{ marginBottom: 10 }}>Engineering Approach</span>
                  <div className="hero-card-value-item">
                    <span className="hero-card-value-bullet" />
                    <span>Production-first — ship reliable, not just features</span>
                  </div>
                  <div className="hero-card-value-item">
                    <span className="hero-card-value-bullet" />
                    <span>End-to-end ownership — design through deployment</span>
                  </div>
                  <div className="hero-card-value-item">
                    <span className="hero-card-value-bullet" />
                    <span>Measure what matters — data-driven decisions</span>
                  </div>
                </div>
              </div>

              <a href={`mailto:${personal.email}`} className="hero-card-cta">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                {personal.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
