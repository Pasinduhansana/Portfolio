import { projects } from "../data/portfolioData";

export default function Projects() {
  const featured = projects.find((p) => p.highlight);
  const rest = projects.filter((p) => !p.highlight);

  return (
    <section id="projects" className="py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="text-white/30 text-xs uppercase tracking-[0.2em] font-medium mb-4">
            Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-lg">
            Selected work.
          </h2>
        </div>

        {/* Featured project — full width */}
        {featured && (
          <div className="mb-10 group relative rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors overflow-hidden p-10 md:p-14">
            {/* Glow */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#4a9eff]/5 blur-[80px]" />

            <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="bg-[#4a9eff]/10 border border-[#4a9eff]/20 text-[#4a9eff] text-xs font-semibold px-3 py-1 rounded-full">
                    {featured.tag}
                  </span>
                  <span className="text-white/30 text-xs">{featured.period}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{featured.title}</h3>
                <p className="text-white/40 text-sm mb-6">{featured.subtitle}</p>
                <p className="text-white/60 text-base leading-relaxed">{featured.description}</p>
              </div>

              <div>
                <p className="text-white/30 text-xs uppercase tracking-widest font-medium mb-5">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {featured.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-white/5 border border-white/8 text-white/60 text-xs font-medium px-3 py-1.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Rest — 3-col grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {rest.map((proj) => (
            <div
              key={proj.title}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 p-8 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="bg-white/5 border border-white/10 text-white/50 text-xs font-medium px-3 py-1 rounded-full">
                  {proj.tag}
                </span>
                <span className="text-white/25 text-xs">{proj.period}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{proj.title}</h3>
              <p className="text-white/40 text-xs mb-4">{proj.subtitle}</p>
              <p className="text-white/50 text-sm leading-relaxed mb-6 flex-1">{proj.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {proj.tech.slice(0, 4).map((t) => (
                  <span key={t} className="text-white/30 text-xs font-medium">
                    {t}
                    {proj.tech.indexOf(t) < Math.min(proj.tech.length, 4) - 1 ? " ·" : ""}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Browse more */}
        <p className="text-white/25 text-sm mt-8 text-center">
          Browse portfolio for more projects.
        </p>
      </div>
    </section>
  );
}
