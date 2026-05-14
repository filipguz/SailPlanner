"use client";

import { WeatherWindow } from "@/lib/types";

interface WeatherTimelineProps {
  windows: WeatherWindow[];
  etaHours: number;
}

const conditionColors = {
  excellent: "#34d399",
  good: "#22d3ee",
  moderate: "#fbbf24",
  poor: "#f97316",
  dangerous: "#ef4444",
};

const conditionLabels = {
  excellent: "Excellent",
  good: "Good",
  moderate: "Moderate",
  poor: "Poor",
  dangerous: "Dangerous",
};

export function WeatherTimeline({ windows, etaHours }: WeatherTimelineProps) {
  const visible = windows.slice(0, 24);
  const maxWind = Math.max(...visible.map((w) => w.windSpeed), 1);
  const maxWave = Math.max(...visible.map((w) => w.waveHeight), 0.1);

  const svgW = 600;
  const svgH = 100;
  const padX = 0;
  const padY = 10;
  const innerW = svgW - padX * 2;
  const innerH = svgH - padY * 2;

  const windPoints = visible
    .map((w, i) => {
      const x = padX + (i / (visible.length - 1)) * innerW;
      const y = padY + innerH - (w.windSpeed / maxWind) * innerH;
      return `${x},${y}`;
    })
    .join(" ");

  const wavePoints = visible
    .map((w, i) => {
      const x = padX + (i / (visible.length - 1)) * innerW;
      const y = padY + innerH - (w.waveHeight / maxWave) * innerH;
      return `${x},${y}`;
    })
    .join(" ");

  const windFill = visible
    .map((w, i) => {
      const x = padX + (i / (visible.length - 1)) * innerW;
      const y = padY + innerH - (w.windSpeed / maxWind) * innerH;
      return `${x},${y}`;
    })
    .join(" ");

  const etaX = Math.min((etaHours / 24) * innerW, innerW);

  return (
    <div className="space-y-3">
      {/* Condition bar */}
      <div className="flex h-2 rounded-full overflow-hidden gap-px">
        {visible.map((w, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm transition-all duration-300"
            style={{
              backgroundColor: conditionColors[w.condition],
              opacity: 0.7,
            }}
            title={`${conditionLabels[w.condition]} — ${w.windSpeed}kts, ${w.waveHeight}m`}
          />
        ))}
      </div>

      {/* SVG chart */}
      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full"
          style={{ height: 100 }}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="windGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="waveGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0.25, 0.5, 0.75].map((f) => (
            <line
              key={f}
              x1={0} y1={padY + innerH * (1 - f)}
              x2={svgW} y2={padY + innerH * (1 - f)}
              stroke="rgba(34,211,238,0.06)"
              strokeWidth="1"
            />
          ))}

          {/* Wave area */}
          <polyline
            points={`0,${svgH} ${wavePoints} ${innerW},${svgH}`}
            fill="url(#waveGrad)"
            stroke="none"
          />
          <polyline
            points={wavePoints}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />

          {/* Wind area fill */}
          <polyline
            points={`0,${svgH} ${windFill} ${innerW},${svgH}`}
            fill="url(#windGrad)"
            stroke="none"
          />
          {/* Wind line */}
          <polyline
            points={windPoints}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* ETA marker */}
          {etaX <= innerW && (
            <g>
              <line
                x1={etaX} y1={0}
                x2={etaX} y2={svgH}
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                strokeOpacity="0.7"
              />
              <circle cx={etaX} cy={padY} r={3} fill="#fbbf24" />
            </g>
          )}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between text-[10px] text-slate-500">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-0.5 bg-cyan-400 rounded" />
            <span>Wind (kts)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-0.5 bg-blue-400 rounded opacity-60" />
            <span>Waves (m)</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-0.5 border-t border-dashed border-amber-400" />
          <span className="text-amber-400">ETA</span>
        </div>
      </div>

      {/* Hour labels */}
      <div className="flex justify-between text-[10px] text-slate-600 px-0">
        {[0, 6, 12, 18, 24].map((h) => (
          <span key={h}>+{h}h</span>
        ))}
      </div>
    </div>
  );
}
