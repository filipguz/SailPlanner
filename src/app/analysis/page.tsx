"use client";

import { useMemo, useState } from "react";
import { Navigation } from "@/components/ui/Navigation";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { GoNoGoIndicator } from "@/components/ui/GoNoGoIndicator";
import { ComfortScore } from "@/components/ui/ComfortScore";
import { WindCompass } from "@/components/ui/WindCompass";
import { WeatherTimeline } from "@/components/charts/WeatherTimeline";
import { WaveVisualization } from "@/components/charts/WaveVisualization";
import { AISummaryPanel } from "@/components/planner/AISummaryPanel";
import { CrossingStats } from "@/components/planner/CrossingStats";
import { RouteMap } from "@/components/planner/RouteMap";
import { HARBORS, calculateCrossing } from "@/lib/data";
import { WeatherWindow } from "@/lib/types";

const CONDITION_COLORS: Record<string, string> = {
  excellent: "#34d399",
  good: "#22d3ee",
  moderate: "#fbbf24",
  poor: "#f97316",
  dangerous: "#ef4444",
};

function HourlyWindCard({ window: w }: { window: WeatherWindow }) {
  const time = new Date(w.time).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const color = CONDITION_COLORS[w.condition];
  return (
    <div
      className="glass rounded-xl p-3 flex flex-col items-center gap-2 transition-all hover:scale-105 cursor-default"
      style={{ borderColor: `${color}20` }}
    >
      <div className="text-xs font-mono text-slate-500">+{w.hour}h</div>
      <div className="text-[10px] text-slate-600">{time}</div>
      <WindCompass direction={w.windDirection} speed={w.windSpeed} size="sm" />
      <div className="text-center">
        <div className="text-xs font-bold number-display" style={{ color }}>
          {w.waveHeight}m
        </div>
        <div className="text-[9px] text-slate-600 uppercase tracking-wider">{w.condition}</div>
      </div>
    </div>
  );
}

function DepartureWindowCard({ label, offset, windows, speedKnots, departure, destination }: {
  label: string;
  offset: number;
  windows: WeatherWindow[];
  speedKnots: number;
  departure: (typeof HARBORS)[0];
  destination: (typeof HARBORS)[0];
}) {
  const slice = windows.slice(offset, offset + 3);
  const avgWind = slice.reduce((s, w) => s + w.windSpeed, 0) / slice.length;
  const maxWave = Math.max(...slice.map((w) => w.waveHeight));
  const condition = slice[0]?.condition ?? "good";
  const color = CONDITION_COLORS[condition];

  return (
    <div
      className="glass rounded-xl p-4 cursor-default hover:scale-[1.02] transition-all duration-200"
      style={{ borderColor: `${color}20` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-xs font-bold text-slate-300">{label}</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">{condition}</div>
        </div>
        <div
          className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
          style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider">Wind</div>
          <div className="text-sm font-bold number-display text-slate-200">{avgWind.toFixed(0)} kts</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider">Waves</div>
          <div className="text-sm font-bold number-display text-slate-200">{maxWave.toFixed(1)} m</div>
        </div>
      </div>
    </div>
  );
}

export default function AnalysisPage() {
  const [selectedHour, setSelectedHour] = useState(0);

  const analysis = useMemo(() => calculateCrossing(
    HARBORS[0],
    HARBORS[4],
    new Date(Date.now() + 3600000 * 6),
    7
  ), []);

  const currentWindow = analysis.weatherWindows[selectedHour];

  const departureWindows = [
    { label: "Now +6h", offset: 0 },
    { label: "Now +12h", offset: 6 },
    { label: "Now +18h", offset: 12 },
    { label: "Tomorrow 06:00", offset: 18 },
    { label: "Tomorrow 12:00", offset: 24 },
    { label: "Tomorrow 18:00", offset: 30 },
  ];

  return (
    <div className="min-h-screen marine-grid">
      <Navigation />

      <div className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
              Weather Analysis
            </div>
            <h1 className="text-2xl font-black text-slate-100">
              {analysis.departure.name} → {analysis.destination.name}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-slate-400">{analysis.distanceNm} NM</span>
              <span className="text-slate-700">·</span>
              <span className="text-sm text-slate-400">~{analysis.etaHours}h passage</span>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="green" pulse>Live</Badge>
            <GoNoGoIndicator status={analysis.goNoGo} />
          </div>
        </div>

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {/* Decision + comfort */}
          <div className="space-y-5">
            <Card glow>
              <CardHeader title="Recommendation" />
              <GoNoGoIndicator status={analysis.goNoGo} large />
              <div className="mt-4 flex items-center justify-between">
                <Badge variant={
                  analysis.riskLevel === "low" ? "green" :
                  analysis.riskLevel === "moderate" ? "cyan" :
                  analysis.riskLevel === "high" ? "amber" : "red"
                }>
                  {analysis.riskLevel} risk
                </Badge>
                {analysis.nightSailing && (
                  <div className="flex items-center gap-1.5 text-xs text-indigo-300">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                    Night sailing
                  </div>
                )}
              </div>
            </Card>

            <Card>
              <CardHeader title="Comfort Score" />
              <div className="flex items-center justify-center">
                <ComfortScore score={analysis.comfortScore} size="lg" />
              </div>
            </Card>
          </div>

          {/* Map */}
          <div className="md:col-span-2">
            <RouteMap
              departure={analysis.departure}
              destination={analysis.destination}
              className="h-full min-h-[300px]"
            />
          </div>
        </div>

        {/* Weather timeline */}
        <Card className="mb-5">
          <CardHeader
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4" />
              </svg>
            }
            title="72-Hour Weather Timeline"
            subtitle="Wind speed (kts) and wave height (m) — click hour to inspect"
          />
          <WeatherTimeline
            windows={analysis.weatherWindows}
            etaHours={analysis.etaHours}
          />
        </Card>

        {/* Hourly detail strip */}
        <Card className="mb-5">
          <CardHeader title="Hourly Breakdown" subtitle="Scroll to view — click to inspect" />
          <div className="overflow-x-auto pb-3">
            <div className="flex gap-3" style={{ minWidth: "max-content" }}>
              {analysis.weatherWindows.slice(0, 24).map((w, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedHour(i)}
                  className={`cursor-pointer ${selectedHour === i ? "ring-1 ring-cyan-400/40 rounded-xl" : ""}`}
                >
                  <HourlyWindCard window={w} />
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Inspected hour detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <Card>
            <CardHeader
              title={`Wind at +${currentWindow.hour}h`}
              subtitle={new Date(currentWindow.time).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" })}
            />
            <div className="flex justify-center py-4">
              <WindCompass
                direction={currentWindow.windDirection}
                speed={currentWindow.windSpeed}
                size="lg"
              />
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Gusts</div>
                <div className="text-lg font-bold number-display text-amber-400">
                  {(currentWindow.windSpeed * 1.3).toFixed(0)}kts
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Visibility</div>
                <div className="text-lg font-bold number-display text-slate-200">
                  {currentWindow.visibility.toFixed(0)}nm
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Rain</div>
                <div className="text-lg font-bold number-display text-slate-200">
                  {currentWindow.precipitation.toFixed(1)}mm
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title={`Waves at +${currentWindow.hour}h`}
              subtitle="Significant wave height"
            />
            <WaveVisualization
              height={currentWindow.waveHeight}
              period={currentWindow.wavePeriod}
            />
            <div className="mt-4 p-3 rounded-lg bg-slate-800/40">
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Sea state</div>
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: CONDITION_COLORS[currentWindow.condition],
                    boxShadow: `0 0 6px ${CONDITION_COLORS[currentWindow.condition]}`,
                  }}
                />
                <span className="text-sm font-semibold" style={{ color: CONDITION_COLORS[currentWindow.condition] }}>
                  {currentWindow.condition.charAt(0).toUpperCase() + currentWindow.condition.slice(1)}
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Departure windows */}
        <Card className="mb-5">
          <CardHeader
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            }
            title="Departure Windows"
            subtitle="Best times to start your crossing"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {departureWindows.map((dw) => (
              <DepartureWindowCard
                key={dw.offset}
                label={dw.label}
                offset={dw.offset}
                windows={analysis.weatherWindows}
                speedKnots={7}
                departure={analysis.departure}
                destination={analysis.destination}
              />
            ))}
          </div>
        </Card>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* AI briefing */}
          <Card glow>
            <CardHeader
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              }
              title="AI Captain's Briefing"
            />
            <AISummaryPanel
              summary={analysis.aiSummary}
              warnings={analysis.warnings}
              recommendations={analysis.recommendations}
            />
          </Card>

          {/* Crossing stats */}
          <Card>
            <CardHeader
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
              title="Passage Details"
              subtitle={`${analysis.departure.name} → ${analysis.destination.name}`}
            />
            <CrossingStats analysis={analysis} />
          </Card>
        </div>
      </div>
    </div>
  );
}
