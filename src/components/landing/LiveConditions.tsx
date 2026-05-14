"use client";

import { useEffect, useState } from "react";
import { WindCompass } from "@/components/ui/WindCompass";
import { Badge } from "@/components/ui/Badge";

interface Conditions {
  windSpeed: number;
  windDir: number;
  waveHeight: number;
  wavePeriod: number;
  visibility: number;
  pressure: number;
  temp: number;
  condition: string;
}

function randomize(base: number, variance: number) {
  return Math.round((base + (Math.random() - 0.5) * variance) * 10) / 10;
}

export function LiveConditions() {
  const [conditions, setConditions] = useState<Conditions>({
    windSpeed: 12,
    windDir: 225,
    waveHeight: 0.8,
    wavePeriod: 7.2,
    visibility: 18,
    pressure: 1013,
    temp: 14,
    condition: "Good",
  });

  const [updated, setUpdated] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setConditions((c) => ({
        ...c,
        windSpeed: Math.max(0, randomize(c.windSpeed, 2)),
        windDir: (c.windDir + randomize(0, 5) + 360) % 360,
        waveHeight: Math.max(0.1, randomize(c.waveHeight, 0.2)),
        pressure: randomize(c.pressure, 1),
      }));
      setUpdated(new Date());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const timeStr = updated.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
              Skagerak — Live Conditions
            </div>
            <h2 className="text-2xl font-black text-slate-100">Current sea state</h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Badge variant="green" pulse>Live</Badge>
            <span className="font-mono">{timeStr}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Wind card */}
          <div className="glass rounded-2xl p-6 flex flex-col items-center gap-4">
            <div className="w-full flex items-center justify-between mb-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Wind</div>
              <Badge variant="cyan" size="sm">SW Skagerak</Badge>
            </div>
            <WindCompass direction={conditions.windDir} speed={conditions.windSpeed} size="lg" />
          </div>

          {/* Wave card */}
          <div className="glass rounded-2xl p-6">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Sea State</div>
            <div className="space-y-4">
              <div>
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <span className="text-3xl font-black number-display text-cyan-400">{conditions.waveHeight}</span>
                    <span className="text-slate-400 ml-1">m</span>
                  </div>
                  <div className="text-xs text-slate-500">Sig. wave height</div>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min(100, (conditions.waveHeight / 4) * 100)}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Period</div>
                  <div className="text-lg font-bold number-display text-slate-200">{conditions.wavePeriod}s</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Visibility</div>
                  <div className="text-lg font-bold number-display text-slate-200">{conditions.visibility}nm</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Pressure</div>
                  <div className="text-lg font-bold number-display text-slate-200">{conditions.pressure}<span className="text-xs text-slate-500 ml-1">hPa</span></div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Air Temp</div>
                  <div className="text-lg font-bold number-display text-slate-200">{conditions.temp}°C</div>
                </div>
              </div>
            </div>
          </div>

          {/* Forecast summary */}
          <div className="glass rounded-2xl p-6">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">24h Outlook</div>
            <div className="space-y-3">
              {[
                { time: "Now", wind: conditions.windSpeed, wave: conditions.waveHeight, condition: "good" as const },
                { time: "+6h", wind: randomize(conditions.windSpeed, 4), wave: randomize(conditions.waveHeight, 0.4), condition: "good" as const },
                { time: "+12h", wind: randomize(conditions.windSpeed + 3, 4), wave: randomize(conditions.waveHeight + 0.3, 0.3), condition: "moderate" as const },
                { time: "+18h", wind: randomize(conditions.windSpeed + 5, 4), wave: randomize(conditions.waveHeight + 0.5, 0.3), condition: "moderate" as const },
                { time: "+24h", wind: randomize(conditions.windSpeed + 2, 4), wave: randomize(conditions.waveHeight + 0.2, 0.3), condition: "good" as const },
              ].map(({ time, wind, wave, condition }) => {
                const condColor = condition === "good" ? "#22d3ee" : condition === "moderate" ? "#fbbf24" : "#ef4444";
                return (
                  <div key={time} className="flex items-center gap-3">
                    <div className="w-10 text-xs text-slate-500 font-mono">{time}</div>
                    <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, (wind / 30) * 100)}%`,
                          backgroundColor: condColor,
                          opacity: 0.7,
                        }}
                      />
                    </div>
                    <div className="w-14 text-right text-xs font-mono text-slate-400">
                      {Math.round(wind)}kts
                    </div>
                    <div className="w-12 text-right text-xs font-mono text-slate-500">
                      {wave.toFixed(1)}m
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
