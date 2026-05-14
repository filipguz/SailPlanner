"use client";

interface ComfortScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export function ComfortScore({ score, size = "md" }: ComfortScoreProps) {
  const pct = Math.max(0, Math.min(100, score));

  let color: string;
  let label: string;
  if (pct >= 80) { color = "#34d399"; label = "Excellent"; }
  else if (pct >= 60) { color = "#22d3ee"; label = "Good"; }
  else if (pct >= 40) { color = "#fbbf24"; label = "Moderate"; }
  else if (pct >= 20) { color = "#f97316"; label = "Poor"; }
  else { color = "#ef4444"; label = "Dangerous"; }

  const sizeMap = { sm: 64, md: 96, lg: 128 };
  const dim = sizeMap[size];
  const strokeWidth = size === "sm" ? 5 : size === "md" ? 7 : 9;
  const radius = (dim - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: dim, height: dim }}>
        <svg width={dim} height={dim} viewBox={`0 0 ${dim} ${dim}`} style={{ transform: "rotate(-90deg)" }}>
          <circle
            cx={dim / 2} cy={dim / 2} r={radius}
            fill="none"
            stroke="rgba(34,211,238,0.08)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={dim / 2} cy={dim / 2} r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${dash} ${circumference}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 1s ease, stroke 0.5s ease", filter: `drop-shadow(0 0 6px ${color}60)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`font-black number-display leading-none ${size === "lg" ? "text-3xl" : size === "md" ? "text-xl" : "text-sm"}`}
            style={{ color }}
          >
            {pct}
          </span>
          {size !== "sm" && (
            <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">/100</span>
          )}
        </div>
      </div>
      {size !== "sm" && (
        <div className="text-xs font-medium tracking-wide" style={{ color }}>{label}</div>
      )}
    </div>
  );
}
