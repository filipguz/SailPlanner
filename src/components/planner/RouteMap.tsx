"use client";

import { Harbor } from "@/lib/types";

interface RouteMapProps {
  departure?: Harbor;
  destination?: Harbor;
  className?: string;
}

const HARBORS_POSITIONS: Record<string, { x: number; y: number }> = {
  larvik:        { x: 0.62, y: 0.15 },
  kristiansand:  { x: 0.38, y: 0.22 },
  arendal:       { x: 0.50, y: 0.18 },
  farsund:       { x: 0.28, y: 0.25 },
  frederikshavn: { x: 0.55, y: 0.72 },
  skagen:        { x: 0.62, y: 0.65 },
  hirtshals:     { x: 0.44, y: 0.70 },
  gothenburg:    { x: 0.80, y: 0.55 },
  stromstad:     { x: 0.76, y: 0.38 },
};

const ALL_HARBORS = [
  { id: "larvik", name: "Larvik", country: "NO" },
  { id: "kristiansand", name: "Kristiansand", country: "NO" },
  { id: "arendal", name: "Arendal", country: "NO" },
  { id: "farsund", name: "Farsund", country: "NO" },
  { id: "frederikshavn", name: "Frederikshavn", country: "DK" },
  { id: "skagen", name: "Skagen", country: "DK" },
  { id: "hirtshals", name: "Hirtshals", country: "DK" },
  { id: "gothenburg", name: "Gothenburg", country: "SE" },
  { id: "stromstad", name: "Strömstad", country: "SE" },
];

const COUNTRY_COLORS: Record<string, string> = {
  NO: "#22d3ee",
  DK: "#fbbf24",
  SE: "#34d399",
};

export function RouteMap({ departure, destination, className = "" }: RouteMapProps) {
  const W = 400;
  const H = 300;

  const depPos = departure ? HARBORS_POSITIONS[departure.id] : null;
  const dstPos = destination ? HARBORS_POSITIONS[destination.id] : null;

  const depX = depPos ? depPos.x * W : null;
  const depY = depPos ? depPos.y * H : null;
  const dstX = dstPos ? dstPos.x * W : null;
  const dstY = dstPos ? dstPos.y * H : null;

  const midX = depX !== null && dstX !== null ? (depX + dstX) / 2 : null;
  const midY = depY !== null && dstY !== null ? (depY + dstY) / 2 - 20 : null;

  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`}
      style={{
        background: "linear-gradient(180deg, #020d1a 0%, #041525 40%, #052038 100%)",
        border: "1px solid rgba(34,211,238,0.1)",
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-full"
        style={{ minHeight: 200 }}
      >
        <defs>
          <radialGradient id="mapGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#041525" stopOpacity="0" />
            <stop offset="100%" stopColor="#020d1a" stopOpacity="0.8" />
          </radialGradient>
          <filter id="harbor-glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#fbbf24" fillOpacity="0.8" />
          </marker>
        </defs>

        {/* Water texture background */}
        <rect width={W} height={H} fill="#041525" />

        {/* Marine grid */}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1={0} y1={(i / 10) * H}
            x2={W} y2={(i / 10) * H}
            stroke="rgba(34,211,238,0.04)"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={(i / 10) * W} y1={0}
            x2={(i / 10) * W} y2={H}
            stroke="rgba(34,211,238,0.04)"
            strokeWidth="1"
          />
        ))}

        {/* Decorative depth contours */}
        <ellipse cx={200} cy={160} rx={160} ry={100} fill="none" stroke="rgba(34,211,238,0.04)" strokeWidth="1" />
        <ellipse cx={200} cy={160} rx={120} ry={75} fill="none" stroke="rgba(34,211,238,0.03)" strokeWidth="1" />
        <ellipse cx={200} cy={160} rx={80} ry={50} fill="none" stroke="rgba(34,211,238,0.03)" strokeWidth="1" />

        {/* Skagerak label */}
        <text x={200} y={160} textAnchor="middle" fill="rgba(34,211,238,0.12)" fontSize="20" fontFamily="system-ui" fontStyle="italic" fontWeight="300" letterSpacing="4">
          SKAGERAK
        </text>

        {/* Route line */}
        {depX !== null && dstX !== null && midX !== null && midY !== null && (
          <g>
            {/* Route glow */}
            <path
              d={`M ${depX} ${depY} Q ${midX} ${midY} ${dstX} ${dstY}`}
              fill="none"
              stroke="rgba(34,211,238,0.15)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Main route */}
            <path
              d={`M ${depX} ${depY} Q ${midX} ${midY} ${dstX} ${dstY}`}
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="8 4"
              markerEnd="url(#arrow)"
              style={{ strokeDashoffset: 0 }}
            />
          </g>
        )}

        {/* Harbor dots */}
        {ALL_HARBORS.map((h) => {
          const pos = HARBORS_POSITIONS[h.id];
          if (!pos) return null;
          const px = pos.x * W;
          const py = pos.y * H;
          const isDep = departure?.id === h.id;
          const isDst = destination?.id === h.id;
          const color = COUNTRY_COLORS[h.country];
          const size = isDep || isDst ? 6 : 3;

          return (
            <g key={h.id}>
              {(isDep || isDst) && (
                <circle
                  cx={px} cy={py} r={14}
                  fill={`${color}15`}
                  stroke={color}
                  strokeWidth="0.5"
                  strokeOpacity="0.3"
                />
              )}
              <circle
                cx={px} cy={py} r={size}
                fill={isDep || isDst ? color : `${color}60`}
                style={isDep || isDst ? { filter: `drop-shadow(0 0 6px ${color})` } : {}}
              />
              {(isDep || isDst || true) && (
                <text
                  x={px + (size + 4)}
                  y={py + 1}
                  fill={isDep || isDst ? color : "rgba(148,163,184,0.5)"}
                  fontSize={isDep || isDst ? 9 : 7}
                  fontFamily="system-ui"
                  fontWeight={isDep || isDst ? "700" : "400"}
                  dominantBaseline="middle"
                >
                  {h.name}
                </text>
              )}
            </g>
          );
        })}

        {/* Vignette */}
        <rect width={W} height={H} fill="url(#mapGrad)" />

        {/* Compass rose */}
        <g transform={`translate(${W - 30}, 24)`}>
          <circle r={16} fill="rgba(4,21,37,0.8)" stroke="rgba(34,211,238,0.15)" strokeWidth="1" />
          {[["N", 0], ["E", 90], ["S", 180], ["W", 270]].map(([label, angle]) => {
            const a = (Number(angle) * Math.PI) / 180;
            const x = Math.sin(a) * 10;
            const y = -Math.cos(a) * 10;
            return (
              <text
                key={String(label)}
                x={x} y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={label === "N" ? "#22d3ee" : "rgba(148,163,184,0.6)"}
                fontSize="6"
                fontWeight="700"
                fontFamily="system-ui"
              >
                {label}
              </text>
            );
          })}
          <circle r={2} fill="#22d3ee" />
        </g>
      </svg>

      {/* Scale bar */}
      <div className="absolute bottom-3 left-4 flex items-center gap-2">
        <div className="flex items-center">
          <div className="w-8 h-px bg-cyan-400/40" />
          <div className="w-px h-2 bg-cyan-400/40" />
        </div>
        <span className="text-[9px] text-slate-500">50 NM</span>
      </div>
    </div>
  );
}
