"use client";

interface WaveVisualizationProps {
  height: number;
  period: number;
}

export function WaveVisualization({ height, period }: WaveVisualizationProps) {
  const amplitude = Math.min(height * 20, 40);
  const color = height < 0.5 ? "#34d399" : height < 1.5 ? "#22d3ee" : height < 2.5 ? "#fbbf24" : "#ef4444";

  const w = 200;
  const h = 80;
  const midY = h / 2;

  const points = Array.from({ length: 41 }, (_, i) => {
    const x = (i / 40) * w;
    const y = midY + Math.sin((i / 40) * Math.PI * 4) * amplitude;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-full">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: 60 }}>
          <defs>
            <linearGradient id="waveVisGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.25" />
              <stop offset="100%" stopColor={color} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Fill below wave */}
          <polyline
            points={`0,${h} ${points} ${w},${h}`}
            fill="url(#waveVisGrad)"
          />

          {/* Wave line */}
          <polyline
            points={points}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: `drop-shadow(0 0 4px ${color}60)` }}
          />

          {/* Wave height indicator */}
          <line
            x1={20} y1={midY - amplitude}
            x2={20} y2={midY + amplitude}
            stroke={color}
            strokeWidth="1"
            strokeOpacity="0.4"
            strokeDasharray="2 2"
          />
          <line x1={14} y1={midY - amplitude} x2={26} y2={midY - amplitude}
            stroke={color} strokeWidth="1" strokeOpacity="0.6" />
          <line x1={14} y1={midY + amplitude} x2={26} y2={midY + amplitude}
            stroke={color} strokeWidth="1" strokeOpacity="0.6" />
        </svg>
      </div>

      <div className="flex items-center justify-center gap-6 text-center">
        <div>
          <div className="text-2xl font-black number-display" style={{ color }}>
            {height}
            <span className="text-sm font-medium text-slate-400 ml-1">m</span>
          </div>
          <div className="text-xs text-slate-500 uppercase tracking-wider">Sig. Height</div>
        </div>
        <div className="w-px h-8 bg-slate-700" />
        <div>
          <div className="text-2xl font-black number-display text-slate-200">
            {period.toFixed(1)}
            <span className="text-sm font-medium text-slate-400 ml-1">s</span>
          </div>
          <div className="text-xs text-slate-500 uppercase tracking-wider">Period</div>
        </div>
      </div>

      {/* Wave bars animation */}
      <div className="flex items-end gap-1 h-8">
        {[0.6, 1, 0.8, 1, 0.7, 0.9, 1, 0.8, 0.6, 0.9].map((h, i) => (
          <div
            key={i}
            className={`w-2 rounded-t wave-bar-${(i % 5) + 1}`}
            style={{
              height: `${h * 28}px`,
              backgroundColor: color,
              opacity: 0.4 + h * 0.4,
            }}
          />
        ))}
      </div>
    </div>
  );
}
