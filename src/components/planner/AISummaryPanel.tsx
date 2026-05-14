"use client";

import { useState, useEffect } from "react";

interface AISummaryPanelProps {
  summary: string;
  warnings: string[];
  recommendations: string[];
  loading?: boolean;
}

export function AISummaryPanel({ summary, warnings, recommendations, loading }: AISummaryPanelProps) {
  const [displayed, setDisplayed] = useState("");
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    if (loading) {
      setDisplayed("");
      return;
    }
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      if (i < summary.length) {
        setDisplayed(summary.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setCursor(false);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [summary, loading]);

  useEffect(() => {
    const t = setInterval(() => setCursor((c) => !c), 500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="space-y-4">
      {/* AI captain header */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#020d1a] animate-blink" />
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-200">AI Captain</div>
          <div className="text-xs text-slate-500">Passage Analysis</div>
        </div>
        <div className="ml-auto">
          <span className="text-[10px] uppercase tracking-widest text-cyan-400/60 font-medium">
            {loading ? "Analyzing..." : "Analysis ready"}
          </span>
        </div>
      </div>

      {/* Summary text */}
      <div className="glass rounded-xl p-4" style={{ minHeight: 80 }}>
        {loading ? (
          <div className="space-y-2">
            {[100, 85, 65].map((w, i) => (
              <div key={i} className={`h-3 rounded shimmer`} style={{ width: `${w}%`, background: "rgba(34,211,238,0.08)" }} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-300 leading-relaxed font-light">
            {displayed}
            {cursor && <span className="inline-block w-0.5 h-4 bg-cyan-400 ml-0.5 align-middle animate-blink" />}
          </p>
        )}
      </div>

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="space-y-2">
          {warnings.map((w, i) => (
            <div key={i} className="flex items-start gap-2.5 px-3 py-2 rounded-lg bg-red-500/8 border border-red-500/15">
              <svg className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="text-xs text-red-300">{w}</span>
            </div>
          ))}
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-2">
          {recommendations.map((r, i) => (
            <div key={i} className="flex items-start gap-2.5 px-3 py-2 rounded-lg bg-cyan-500/6 border border-cyan-500/12">
              <svg className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs text-slate-300">{r}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
