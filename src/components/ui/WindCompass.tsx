"use client";

import { useEffect, useState } from "react";

interface WindCompassProps {
  direction: number;
  speed: number;
  size?: "sm" | "md" | "lg";
}

const DIRECTIONS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

function degreesToCardinal(degrees: number): string {
  const index = Math.round(degrees / 45) % 8;
  return DIRECTIONS[index];
}

export function WindCompass({ direction, speed, size = "md" }: WindCompassProps) {
  const [displayDir, setDisplayDir] = useState(direction);

  useEffect(() => {
    setDisplayDir(direction);
  }, [direction]);

  const sizeConfig = {
    sm: { outer: 80, inner: 60, fontSize: "text-xs", speedSize: "text-sm" },
    md: { outer: 120, inner: 90, fontSize: "text-xs", speedSize: "text-base" },
    lg: { outer: 160, inner: 120, fontSize: "text-sm", speedSize: "text-xl" },
  }[size];

  const cx = sizeConfig.outer / 2;
  const cy = sizeConfig.outer / 2;
  const r = sizeConfig.inner / 2;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: sizeConfig.outer, height: sizeConfig.outer }}>
        <svg
          width={sizeConfig.outer}
          height={sizeConfig.outer}
          viewBox={`0 0 ${sizeConfig.outer} ${sizeConfig.outer}`}
        >
          {/* Outer ring */}
          <circle
            cx={cx}
            cy={cy}
            r={cx - 2}
            fill="rgba(4,21,37,0.8)"
            stroke="rgba(34,211,238,0.15)"
            strokeWidth="1"
          />
          {/* Inner rings */}
          <circle cx={cx} cy={cy} r={r * 0.7} fill="none" stroke="rgba(34,211,238,0.06)" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={r * 0.4} fill="none" stroke="rgba(34,211,238,0.06)" strokeWidth="1" />

          {/* Tick marks */}
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10 * Math.PI) / 180;
            const isCardinal = i % 9 === 0;
            const isMajor = i % 3 === 0;
            const rOuter = cx - 4;
            const rInner = isCardinal ? cx - 12 : isMajor ? cx - 9 : cx - 7;
            const x1 = cx + rOuter * Math.sin(angle);
            const y1 = cy - rOuter * Math.cos(angle);
            const x2 = cx + rInner * Math.sin(angle);
            const y2 = cy - rInner * Math.cos(angle);
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={isCardinal ? "rgba(34,211,238,0.5)" : "rgba(34,211,238,0.15)"}
                strokeWidth={isCardinal ? 1.5 : 0.8}
              />
            );
          })}

          {/* Cardinal labels */}
          {["N", "E", "S", "W"].map((label, i) => {
            const angle = (i * 90 * Math.PI) / 180;
            const labelR = cx - 18;
            const x = cx + labelR * Math.sin(angle);
            const y = cy - labelR * Math.cos(angle);
            return (
              <text
                key={label}
                x={x} y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={label === "N" ? "#22d3ee" : "rgba(148,163,184,0.7)"}
                fontSize={size === "lg" ? 10 : 8}
                fontWeight="600"
                fontFamily="system-ui"
              >
                {label}
              </text>
            );
          })}

          {/* Wind direction needle */}
          <g transform={`rotate(${displayDir}, ${cx}, ${cy})`}>
            {/* Arrow head (pointing from) */}
            <polygon
              points={`${cx},${cy - r * 0.75} ${cx - 5},${cy} ${cx + 5},${cy}`}
              fill="#22d3ee"
              opacity="0.9"
            />
            {/* Tail */}
            <polygon
              points={`${cx},${cy + r * 0.55} ${cx - 3},${cy} ${cx + 3},${cy}`}
              fill="rgba(34,211,238,0.3)"
            />
          </g>

          {/* Center dot */}
          <circle cx={cx} cy={cy} r={3} fill="#22d3ee" />
        </svg>
      </div>

      <div className="text-center">
        <div className={`font-bold number-display text-slate-100 ${sizeConfig.speedSize}`}>
          {speed}
          <span className="text-xs text-slate-400 ml-1">kts</span>
        </div>
        <div className="text-xs text-cyan-400 font-medium tracking-wider">
          {degreesToCardinal(direction)} {direction}°
        </div>
      </div>
    </div>
  );
}
