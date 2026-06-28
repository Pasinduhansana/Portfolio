import { research } from "../data/portfolioData";

export default function Research() {
  return (
    <section id="research" className="py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <p className="text-white/30 text-xs uppercase tracking-[0.2em] font-medium mb-6">
              {research.eyebrow}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-8">
              {research.heading}
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">{research.description}</p>

            {/* Publication badge */}
            <div className="inline-flex items-center gap-2 bg-[#4a9eff]/10 border border-[#4a9eff]/20 px-5 py-3 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#4a9eff] animate-pulse" />
              <span className="text-[#4a9eff] text-sm font-semibold">Published — ICTICM 2026</span>
            </div>
          </div>

          {/* Right — detail cards */}
          <div className="space-y-5">
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
              <p className="text-white/30 text-xs uppercase tracking-widest font-medium mb-3">Institution</p>
              <p className="text-white font-medium">{research.institution}</p>
              <p className="text-white/40 text-sm mt-1">{research.supervisor}</p>
            </div>

            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
              <p className="text-white/30 text-xs uppercase tracking-widest font-medium mb-4">Research Team</p>
              <div className="flex flex-wrap gap-2">
                {research.team.map((member) => (
                  <span
                    key={member}
                    className="bg-white/5 border border-white/8 text-white/60 text-sm px-3 py-1.5 rounded-full"
                  >
                    {member}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
              <p className="text-white/30 text-xs uppercase tracking-widest font-medium mb-4">Subsystems</p>
              <div className="space-y-2">
                {[
                  "Location-aware flood & landslide risk monitoring",
                  "PAGES — Psycho-Attentional Gated Educational System",
                  "SAAMP — Semantic-Aware Adaptive Message Prioritization",
                ].map((sub) => (
                  <div key={sub} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-[#4a9eff] shrink-0" />
                    <span className="text-white/50 text-sm">{sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
