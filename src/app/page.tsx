import { Navigation } from "@/components/ui/Navigation";
import { Hero } from "@/components/landing/Hero";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { LiveConditions } from "@/components/landing/LiveConditions";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-16">
        <Hero />
        <LiveConditions />
        <FeatureGrid />

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass rounded-3xl p-12 relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(34,211,238,0.15) 0%, transparent 70%)",
                }}
              />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-black text-slate-100 mb-4">
                  Ready to set sail?
                </h2>
                <p className="text-slate-400 mb-8 font-light leading-relaxed">
                  Plan your Skagerak crossing with confidence. Get real-time weather windows,
                  AI-powered passage analysis, and expert safety recommendations in minutes.
                </p>
                <Link
                  href="/planner"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #22d3ee, #0ea5e9)",
                    color: "#020d1a",
                    boxShadow: "0 0 40px rgba(34,211,238,0.3)",
                  }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                      d="M3 15c0 3.314 4.03 6 9 6s9-2.686 9-6M3 15V9l9-6 9 6v6M3 15l9-3 9 3" />
                  </svg>
                  Start Planning Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-600">
            © 2026 Skagerak Crossing Planner · All data for planning purposes only
          </div>
          <div className="flex items-center gap-6 text-xs text-slate-600">
            <span>Norway · Sweden · Denmark</span>
            <span>·</span>
            <span>Always check official forecasts</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
