import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { ArrowLeftIcon, ArrowRightIcon, SearchIcon } from "../components/Icons";

const typeToCategory = {
  "Research / Full Stack": "Full Stack",
  "FinTech / Full Stack": "Full Stack",
  "Desktop / ML": "Desktop",
  "AI / Web": "Full Stack",
  "Tourism & Hospitality": "Web Development",
  "Retail": "Full Stack",
  "Business Intelligence": "Data & BI",
  "Automation": "Data & BI",
};

const getCategory = (p) => typeToCategory[p.type] || "Other";
const generalizedCategories = ["All", "Full Stack", "Web Development", "Desktop", "Data & BI"];

export default function AllProjects() {
  const ref = useReveal();
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCategory = activeFilter === "All" || getCategory(p) === activeFilter;
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="all-projects-page">
      <div className="all-projects-container">
        <Link to="/" className="all-projects-back">
          <ArrowLeftIcon size={14} />
          Back
        </Link>

        <div ref={ref}>
          <p className="reveal section-label">Portfolio</p>
          <h1 className="reveal reveal-delay-1 all-projects-title">All Projects</h1>
          <p className="reveal reveal-delay-2 all-projects-subtitle">
            A complete collection of everything I've designed and built.
          </p>

          <div className="reveal reveal-delay-3 all-projects-filter-bar">
            <div className="all-projects-pills-wrapper">
              <div className="all-projects-pills">
                {generalizedCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`all-projects-pill ${activeFilter === cat ? "active" : ""}`}
                  >
                    {cat}
                    {cat !== "All" && (
                      <span className="all-projects-pill-count">
                        {projects.filter((p) => getCategory(p) === cat).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="all-projects-search">
              <SearchIcon size={14} />
              <input
                type="text"
                placeholder="Search by name, description, or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="all-projects-search-input"
              />
              {searchQuery && (
                <button className="all-projects-search-clear" onClick={() => setSearchQuery("")}>
                  &times;
                </button>
              )}
            </div>
          </div>

          <div className="all-projects-count">
            <span>
              Showing <strong>{filtered.length}</strong> of <strong>{projects.length}</strong> projects
            </span>
            {(activeFilter !== "All" || searchQuery) && (
              <button className="all-projects-clear-filters" onClick={() => { setActiveFilter("All"); setSearchQuery(""); }}>
                Clear filters
              </button>
            )}
          </div>

          <div className="all-projects-grid">
            {filtered.map((proj, i) => (
              <Link
                to={`/projects/${proj.id}`}
                key={proj.id}
                className="all-projects-card"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="all-projects-card-image">
                  <img src={proj.cover} alt={proj.title} loading="lazy" />
                </div>
                <div className="all-projects-card-overlay" />
                <div className="all-projects-card-content">
                  <div className="project-card-meta">
                    <span className="project-card-year">{proj.year}</span>
                    <span
                      className="project-card-tag"
                      style={{ background: `${proj.accent}22`, color: proj.accent, border: `1px solid ${proj.accent}33` }}
                    >
                      {proj.tag}
                    </span>
                    {proj.featured && (
                      <span className="all-projects-featured-badge">Featured</span>
                    )}
                  </div>
                  <h3 className="all-projects-card-title">{proj.title}</h3>
                  <p className="all-projects-card-subtitle">{proj.subtitle}</p>
                  <div className="project-card-tech">
                    {proj.tech.slice(0, 4).map((t) => <span key={t}>{t}</span>)}
                    {proj.tech.length > 4 && <span>+{proj.tech.length - 4}</span>}
                  </div>
                  <div className="project-card-action">
                    View project <ArrowRightIcon size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="all-projects-empty">
              <div className="all-projects-empty-icon">
                <SearchIcon size={20} />
              </div>
              <p className="all-projects-empty-title">No projects found</p>
              <p className="all-projects-empty-text">
                Try adjusting your search or filter to find what you're looking for.
              </p>
              <button className="all-projects-empty-btn" onClick={() => { setActiveFilter("All"); setSearchQuery(""); }}>
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
