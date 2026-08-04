import { useState, useEffect } from "react";
import { personal, projects } from "../data/portfolioData";
import Button from "../components/Button";
import { GitHubIcon, ArrowRightIcon, LinkedInIcon } from "../components/Icons";

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % projects.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const offsetOf = (i) => (i - index + projects.length) % projects.length;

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

            <p className="hero-tagline">{personal.tagline}</p>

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
            <div className="hero-card-stack">
              {projects.map((proj, i) => {
                const offset = offsetOf(i);
                return (
                  <article
                    key={proj.id}
                    className="hero-project-card"
                    data-offset={offset}
                    style={{ "--project-accent": proj.accent }}
                    onClick={() => setIndex(i)}
                  >
                    <div
                      className="hero-project-cover"
                      style={{ backgroundImage: `url(${proj.cover})` }}
                    />
                    <div className="hero-project-fade" />
                    <div className="hero-project-body">
                      <div className="hero-project-meta">
                        <span className="hero-project-year">{proj.year}</span>
                        <span className="hero-project-tag">{proj.tag}</span>
                      </div>
                      <h3 className="hero-project-title">{proj.title}</h3>
                      <p className="hero-project-subtitle">{proj.subtitle}</p>
                      <div className="hero-project-tech">
                        {proj.tech.slice(0, 3).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <span className="hero-project-counter">
                      {i + 1}/{projects.length}
                    </span>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="hero-stats">
          {personal.stats.map((stat, i) => (
            <div key={i} className="hero-stat">
              <span className="hero-stat-value">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
