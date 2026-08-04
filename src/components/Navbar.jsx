import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../ThemeContext";
import { personal, nav } from "../data/portfolioData";
import Button from "./Button";
import { SunIcon, MoonIcon, MenuIcon, CloseIcon, DownloadIcon } from "./Icons";
import cvUrl from "../data/Pasindu_Hansana_CV.pdf";

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = nav.map((n) => n.href.replace("/#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => setOpen(false), [location.pathname]);

  const linkHref = (href) => href;

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          {personal.name.split(" ")[0]}
          <span className="navbar-logo-dot" />
        </Link>

        <nav className="navbar-links hidden-mobile">
          {nav.map((item) => {
            const sectionId = item.href.replace("/#", "");
            const isActive = isHome && activeSection === sectionId;
            return (
              <a key={item.href} href={linkHref(item.href)} className={`navbar-link ${isActive ? "active" : ""}`}>
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <Button variant="icon" onClick={toggle} aria-label="Toggle theme">
            {dark ? <SunIcon size={15} /> : <MoonIcon size={15} />}
          </Button>

          <Button href={linkHref("/#contact")} size="sm" className="hidden-mobile">
            Contact
          </Button>

          <Button href={cvUrl} download="Pasindu_Hansana_CV.pdf" size="sm" variant="secondary" className="hidden-mobile" icon={<DownloadIcon size={14} />} iconPosition="right">
            Download CV
          </Button>

          <Button variant="icon" onClick={() => setOpen(!open)} className="show-mobile" aria-label="Menu">
            {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="navbar-mobile-menu" style={{ maxWidth: 1100, margin: "0 auto" }}>
          {nav.map((item) => (
            <a key={item.href} href={linkHref(item.href)} className="navbar-mobile-link">
              {item.label}
            </a>
          ))}
          <div style={{ marginTop: 10, padding: "0 14px" }}>
            <Button href={linkHref("/#contact")} className="btn-full">
              Contact
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
