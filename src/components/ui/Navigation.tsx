"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/planner", label: "Planner" },
    { href: "/analysis", label: "Analysis" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-cyan-500/8">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-700/30 border border-cyan-500/30 flex items-center justify-center">
              <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15c0 3.314 4.03 6 9 6s9-2.686 9-6M3 15V9l9-6 9 6v6M3 15l9-3 9 3" />
              </svg>
            </div>
            <div className="absolute inset-0 rounded-lg bg-cyan-400/10 blur-sm animate-pulse" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-100 tracking-wide leading-none">Skagerak</div>
            <div className="text-[10px] text-cyan-400/70 font-medium tracking-widest uppercase leading-none mt-0.5">Crossing Planner</div>
          </div>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${active
                    ? "bg-cyan-500/12 text-cyan-400 border border-cyan-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/4"
                  }
                `}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
            <div className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </div>
            Live data
          </div>
          <Link
            href="/planner"
            className="px-4 py-2 rounded-lg text-xs font-bold tracking-wide text-navy-900 bg-cyan-400 hover:bg-cyan-300 transition-colors"
            style={{ color: "#020d1a" }}
          >
            Plan Crossing
          </Link>
        </div>
      </div>
    </nav>
  );
}
