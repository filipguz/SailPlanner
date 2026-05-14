"use client";

import { CrossingAnalysis } from "@/lib/types";

interface CrossingStatsProps {
  analysis: CrossingAnalysis;
}

function StatItem({ label, value, unit, icon, color = "text-slate-100" }: {
  label: string;
  value: string | number;
  unit?: string;
  icon: React.ReactNode;
  color?: string;
}) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-800/50 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-cyan-500/8 border border-cyan-500/12 flex items-center justify-center text-cyan-400/70 flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
        <div className={`text-sm font-bold number-display ${color}`}>
          {value}
          {unit && <span className="text-xs font-normal text-slate-500 ml-1">{unit}</span>}
        </div>
      </div>
    </div>
  );
}

export function CrossingStats({ analysis }: CrossingStatsProps) {
  const depTime = analysis.departureTime.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const depDate = analysis.departureTime.toLocaleDateString("en-GB", { month: "short", day: "numeric" });
  const etaTime = analysis.etaArrival.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const etaDate = analysis.etaArrival.toLocaleDateString("en-GB", { month: "short", day: "numeric" });

  const riskColors = {
    low: "text-emerald-400",
    moderate: "text-cyan-400",
    high: "text-amber-400",
    extreme: "text-red-400",
  };

  return (
    <div>
      <StatItem
        label="Distance"
        value={analysis.distanceNm.toFixed(1)}
        unit="NM"
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        }
      />
      <StatItem
        label="Estimated passage time"
        value={`${Math.floor(analysis.etaHours)}h ${Math.round((analysis.etaHours % 1) * 60)}m`}
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />
      <StatItem
        label="Departure"
        value={`${depTime}`}
        unit={depDate}
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3l14 9-14 9V3z" />
          </svg>
        }
        color="text-cyan-400"
      />
      <StatItem
        label="ETA"
        value={`${etaTime}`}
        unit={etaDate}
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21l1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
          </svg>
        }
        color="text-amber-400"
      />
      <StatItem
        label="Night sailing"
        value={analysis.nightSailing ? `${analysis.nightHours.toFixed(1)}h` : "None"}
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        }
        color={analysis.nightSailing ? "text-indigo-300" : "text-slate-400"}
      />
      <StatItem
        label="Fuel estimate"
        value={analysis.fuelEstimate}
        unit="L"
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
          </svg>
        }
      />
      <StatItem
        label="Risk level"
        value={analysis.riskLevel.charAt(0).toUpperCase() + analysis.riskLevel.slice(1)}
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        }
        color={riskColors[analysis.riskLevel]}
      />
    </div>
  );
}
