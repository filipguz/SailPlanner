"use client";

import { GoStatus } from "@/lib/types";

interface GoNoGoIndicatorProps {
  status: GoStatus;
  large?: boolean;
}

const config = {
  "GO": {
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    glow: "shadow-[0_0_30px_rgba(52,211,153,0.2)]",
    dot: "bg-emerald-400",
    label: "GO",
    sub: "Conditions favorable",
  },
  "CAUTION": {
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    glow: "shadow-[0_0_30px_rgba(251,191,36,0.2)]",
    dot: "bg-amber-400",
    label: "CAUTION",
    sub: "Monitor conditions",
  },
  "NO-GO": {
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    glow: "shadow-[0_0_30px_rgba(248,113,113,0.2)]",
    dot: "bg-red-400",
    label: "NO-GO",
    sub: "Unsafe conditions",
  },
};

export function GoNoGoIndicator({ status, large }: GoNoGoIndicatorProps) {
  const c = config[status];

  if (large) {
    return (
      <div className={`rounded-2xl border ${c.bg} ${c.border} ${c.glow} p-6 text-center`}>
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className={`relative flex h-3 w-3`}>
            <span className={`absolute inline-flex h-full w-full rounded-full ${c.dot} opacity-75 animate-ping`} />
            <span className={`relative inline-flex rounded-full h-3 w-3 ${c.dot}`} />
          </div>
          <span className={`text-3xl font-black tracking-widest ${c.color}`}>{c.label}</span>
        </div>
        <p className="text-sm text-slate-400">{c.sub}</p>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${c.bg} ${c.border}`}>
      <div className="relative flex h-2 w-2">
        <span className={`absolute inline-flex h-full w-full rounded-full ${c.dot} opacity-75 animate-ping`} />
        <span className={`relative inline-flex rounded-full h-2 w-2 ${c.dot}`} />
      </div>
      <span className={`text-sm font-bold tracking-widest ${c.color}`}>{c.label}</span>
    </div>
  );
}
