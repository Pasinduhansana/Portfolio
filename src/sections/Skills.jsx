import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="text-white/30 text-xs uppercase tracking-[0.2em] font-medium mb-4">
            Technical Skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            What I work with.
          </h2>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0">
          {Object.entries(skills).map(([category, items], idx) => (
            <div
              key={category}
              className="border-t border-l border-white/5 p-8 first:border-l-0 hover:bg-white/[0.015] transition-colors"
              style={{ borderLeftWidth: idx % 3 === 0 ? 0 : undefined }}
            >
              <p className="text-[#4a9eff] text-xs uppercase tracking-widest font-semibold mb-5">
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="text-white/60 text-sm font-medium bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/15 hover:text-white transition-all"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills */}
        <div className="mt-16 pt-12 border-t border-white/5">
          <p className="text-white/30 text-xs uppercase tracking-[0.2em] font-medium mb-6">Soft Skills</p>
          <div className="flex flex-wrap gap-3">
            {[
              "Data-Driven Decision Making",
              "Cross-Functional Collaboration",
              "Problem Solving & Critical Thinking",
              "Project Coordination",
              "Agile Scrum",
              "System Design",
              "Stakeholder Management",
            ].map((s) => (
              <span
                key={s}
                className="text-white/50 text-sm border border-white/10 px-4 py-2 rounded-full hover:border-white/25 hover:text-white/80 transition-all"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
