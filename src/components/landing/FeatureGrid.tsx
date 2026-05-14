"use client";

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    title: "Interactive Route Map",
    description: "Nautical chart-inspired map with depth contours, route visualization, and harbor markers across Skagerak.",
    color: "#22d3ee",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    title: "72h Weather Window",
    description: "Detailed wind speed, direction, wave height and period forecasts for the entire passage duration.",
    color: "#34d399",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "AI Captain Summary",
    description: "Intelligent passage analysis with contextual warnings, optimal departure windows, and crew briefing text.",
    color: "#fbbf24",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Go / No-Go Decision",
    description: "Clear traffic-light recommendation based on integrated sea state, wind, visibility, and crew safety factors.",
    color: "#34d399",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
    title: "Night Sailing Indicator",
    description: "Automatic night passage detection with adjusted safety thresholds and nav-light reminders.",
    color: "#818cf8",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Comfort Score",
    description: "0-100 comfort rating integrating swell angle, wind against tide, seasickness risk, and passage duration.",
    color: "#f59e0b",
  },
];

export function FeatureGrid() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-[11px] font-bold text-cyan-400 tracking-widest uppercase mb-4">
            Features
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-100 mb-4">
            Everything for a safe crossing
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base font-light">
            Professional-grade tools normally found in expedition software, now accessible to every skipper.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300 cursor-default"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                style={{
                  background: `${f.color}15`,
                  border: `1px solid ${f.color}25`,
                  color: f.color,
                }}
              >
                {f.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-100 mb-2 tracking-wide">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-light">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
