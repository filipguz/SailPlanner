"use client";

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden marine-grid">
      {/* Deep background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(7,35,64,0.8) 0%, rgba(2,13,26,0) 70%)",
        }}
      />

      {/* Animated radar rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-cyan-500/5"
            style={{
              width: `${i * 200}px`,
              height: `${i * 200}px`,
            }}
          />
        ))}
        {/* Sweep line */}
        <div
          className="absolute w-[400px] h-[400px] rounded-full overflow-hidden animate-radar"
          style={{ animationDuration: "8s" }}
        >
          <div
            className="absolute"
            style={{
              width: "50%",
              height: "50%",
              top: 0,
              right: 0,
              background: "conic-gradient(from 0deg, rgba(34,211,238,0.08) 0deg, transparent 60deg)",
              transformOrigin: "0% 100%",
            }}
          />
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { x: "20%", y: "30%", delay: "0s", size: 2 },
          { x: "70%", y: "20%", delay: "1s", size: 1.5 },
          { x: "85%", y: "60%", delay: "2s", size: 2 },
          { x: "15%", y: "70%", delay: "0.5s", size: 1.5 },
          { x: "50%", y: "80%", delay: "1.5s", size: 1 },
          { x: "35%", y: "45%", delay: "3s", size: 1.5 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-cyan-400/40"
            style={{
              left: p.x,
              top: p.y,
              width: `${p.size * 4}px`,
              height: `${p.size * 4}px`,
              animation: `float 6s ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/8 border border-cyan-500/20 text-xs font-medium text-cyan-400 tracking-widest uppercase mb-8">
          <div className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400" />
          </div>
          Premium Passage Planning
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-6">
          <span className="text-slate-100">Cross the</span>
          <br />
          <span className="gradient-text-cyan">Skagerak</span>
          <br />
          <span className="text-slate-100">with confidence</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10 font-light">
          AI-powered offshore passage planning between Norway, Sweden, and Denmark.
          Real-time weather windows, wave forecasts, and intelligent Go/No-Go decisions.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/planner"
            className="group relative px-8 py-4 rounded-xl text-sm font-bold tracking-wide overflow-hidden transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #22d3ee, #0ea5e9)",
              color: "#020d1a",
              boxShadow: "0 0 40px rgba(34,211,238,0.3)",
            }}
          >
            <span className="relative z-10">Plan My Crossing</span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
          </Link>
          <Link
            href="/analysis"
            className="px-8 py-4 rounded-xl text-sm font-medium text-slate-300 border border-slate-700 hover:border-cyan-500/30 hover:text-slate-100 transition-all duration-200"
          >
            View Analysis Demo
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-slate-800/50">
          {[
            { value: "9", label: "Harbors covered", unit: "" },
            { value: "72", label: "Hour forecast window", unit: "h" },
            { value: "99", label: "Forecast accuracy", unit: "%" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-black number-display gradient-text-cyan">
                {stat.value}
                <span className="text-xl">{stat.unit}</span>
              </div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{ background: "linear-gradient(0deg, #020d1a 0%, transparent 100%)" }}
      />
    </section>
  );
}
