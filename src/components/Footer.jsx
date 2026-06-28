import { personal, nav } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <span className="text-white font-semibold text-sm">
            {personal.name.split(" ")[0]}<span className="text-[#4a9eff]">.</span>
          </span>
          <div className="hidden md:flex gap-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-white/30 hover:text-white text-xs transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/30 hover:text-white text-xs transition-colors"
          >
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/30 hover:text-white text-xs transition-colors"
          >
            LinkedIn
          </a>
          <span className="text-white/20 text-xs">
            © {new Date().getFullYear()}, {personal.name}. All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
