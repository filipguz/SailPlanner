"use client";

import { useState, useCallback } from "react";
import { Harbor, CrossingAnalysis } from "@/lib/types";
import { calculateCrossing } from "@/lib/data";
import { Navigation } from "@/components/ui/Navigation";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { GoNoGoIndicator } from "@/components/ui/GoNoGoIndicator";
import { ComfortScore } from "@/components/ui/ComfortScore";
import { WindCompass } from "@/components/ui/WindCompass";
import { WeatherTimeline } from "@/components/charts/WeatherTimeline";
import { WaveVisualization } from "@/components/charts/WaveVisualization";
import { RouteMap } from "@/components/planner/RouteMap";
import { HarborSelector } from "@/components/planner/HarborSelector";
import { AISummaryPanel } from "@/components/planner/AISummaryPanel";
import { CrossingStats } from "@/components/planner/CrossingStats";
import Link from "next/link";

export default function PlannerPage() {
  const [departure, setDeparture] = useState<Harbor | undefined>();
  const [destination, setDestination] = useState<Harbor | undefined>();
  const [departureDate, setDepartureDate] = useState(() => {
    const d = new Date();
    d.setHours(d.getHours() + 6, 0, 0, 0);
    return d.toISOString().slice(0, 16);
  });
  const [speedKnots, setSpeedKnots] = useState(7);
  const [analysis, setAnalysis] = useState<CrossingAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const canAnalyze = departure && destination;

  const handleAnalyze = useCallback(() => {
    if (!departure || !destination) return;
    setLoading(true);
    setAnalyzed(true);
    setTimeout(() => {
      const result = calculateCrossing(
        departure,
        destination,
        new Date(departureDate),
        speedKnots
      );
      setAnalysis(result);
      setLoading(false);
    }, 1800);
  }, [departure, destination, departureDate, speedKnots]);

  const currentWindow = analysis?.weatherWindows[0];

  return (
    <div className="min-h-screen marine-grid">
      <Navigation />

      <div className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
              Passage Planner
            </div>
            <h1 className="text-2xl font-black text-slate-100">Skagerak Crossing</h1>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="green" pulse>Live forecast</Badge>
            {analysis && (
              <Link
                href="/analysis"
                className="px-4 py-2 text-xs font-semibold text-cyan-400 border border-cyan-500/20 rounded-lg hover:bg-cyan-500/8 transition-colors"
              >
                Full Analysis →
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left column: Planning inputs */}
          <div className="lg:col-span-1 space-y-5">
            {/* Route config */}
            <Card>
              <CardHeader
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                }
                title="Route"
                subtitle="Select departure and destination"
              />

              <div className="space-y-4">
                <HarborSelector
                  label="Departure"
                  value={departure}
                  onChange={setDeparture}
                  exclude={destination?.id}
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l14 9-14 9V3z" />
                    </svg>
                  }
                />

                {/* Swap button */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-slate-800" />
                  <button
                    onClick={() => {
                      const tmp = departure;
                      setDeparture(destination);
                      setDestination(tmp);
                    }}
                    className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                  </button>
                  <div className="flex-1 h-px bg-slate-800" />
                </div>

                <HarborSelector
                  label="Destination"
                  value={destination}
                  onChange={setDestination}
                  exclude={departure?.id}
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  }
                />
              </div>
            </Card>

            {/* Timing */}
            <Card>
              <CardHeader
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                title="Departure Time"
                subtitle="When are you leaving?"
              />
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-500 uppercase tracking-widest mb-2">
                    Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full glass rounded-xl px-4 py-3 text-sm text-slate-200 outline-none focus:border-cyan-500/30 transition-colors"
                    style={{ colorScheme: "dark" }}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 uppercase tracking-widest mb-2">
                    Speed — {speedKnots} knots
                  </label>
                  <input
                    type="range"
                    min={3}
                    max={15}
                    step={0.5}
                    value={speedKnots}
                    onChange={(e) => setSpeedKnots(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-600 mt-1">
                    <span>3 kts</span>
                    <span>Motor</span>
                    <span>15 kts</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Analyze button */}
            <button
              onClick={handleAnalyze}
              disabled={!canAnalyze || loading}
              className={`w-full py-4 rounded-xl text-sm font-black tracking-widest uppercase transition-all duration-300
                ${canAnalyze && !loading
                  ? "hover:scale-[1.02] active:scale-[0.98]"
                  : "opacity-40 cursor-not-allowed"
                }
              `}
              style={canAnalyze ? {
                background: "linear-gradient(135deg, #22d3ee, #0ea5e9)",
                color: "#020d1a",
                boxShadow: "0 0 30px rgba(34,211,238,0.25)",
              } : {
                background: "rgba(34,211,238,0.15)",
                color: "rgba(34,211,238,0.4)",
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyzing...
                </span>
              ) : "Analyze Crossing"}
            </button>
          </div>

          {/* Center: Map + AI */}
          <div className="lg:col-span-2 space-y-5">
            {/* Route map */}
            <RouteMap
              departure={departure}
              destination={destination}
              className="h-64 sm:h-80"
            />

            {!analyzed && (
              <div className="glass rounded-2xl p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-cyan-500/8 border border-cyan-500/15 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-cyan-400/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 15c0 3.314 4.03 6 9 6s9-2.686 9-6M3 15V9l9-6 9 6v6M3 15l9-3 9 3" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-slate-400 mb-2">Select your route</h3>
                <p className="text-sm text-slate-600">
                  Choose departure and destination harbors, then analyze your crossing.
                </p>
              </div>
            )}

            {analyzed && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Go/No-Go */}
                <Card>
                  <CardHeader title="Decision" subtitle="Crossing recommendation" />
                  {loading ? (
                    <div className="h-24 rounded-xl bg-slate-800/50 shimmer" />
                  ) : analysis ? (
                    <div className="space-y-4">
                      <GoNoGoIndicator status={analysis.goNoGo} large />
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">Risk level</span>
                        <Badge
                          variant={analysis.riskLevel === "low" ? "green" : analysis.riskLevel === "moderate" ? "cyan" : analysis.riskLevel === "high" ? "amber" : "red"}
                        >
                          {analysis.riskLevel}
                        </Badge>
                      </div>
                    </div>
                  ) : null}
                </Card>

                {/* Comfort */}
                <Card>
                  <CardHeader title="Comfort Score" subtitle="Passage quality rating" />
                  {loading ? (
                    <div className="h-24 rounded-xl bg-slate-800/50 shimmer" />
                  ) : analysis ? (
                    <div className="flex items-center justify-center gap-6">
                      <ComfortScore score={analysis.comfortScore} size="lg" />
                      <div className="space-y-2 text-sm">
                        <div className="text-slate-400">
                          <span className="text-slate-200 font-bold">{analysis.distanceNm} NM</span> crossing
                        </div>
                        <div className="text-slate-400">
                          ~<span className="text-slate-200 font-bold">{analysis.etaHours}h</span> passage
                        </div>
                        {analysis.nightSailing && (
                          <div className="flex items-center gap-1.5 text-indigo-400 text-xs">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                            </svg>
                            {analysis.nightHours}h night sailing
                          </div>
                        )}
                      </div>
                    </div>
                  ) : null}
                </Card>

                {/* Wind */}
                <Card>
                  <CardHeader title="Wind Conditions" subtitle="At departure" />
                  {loading ? (
                    <div className="h-24 rounded-xl bg-slate-800/50 shimmer" />
                  ) : currentWindow ? (
                    <div className="flex justify-center">
                      <WindCompass
                        direction={currentWindow.windDirection}
                        speed={currentWindow.windSpeed}
                        size="md"
                      />
                    </div>
                  ) : null}
                </Card>

                {/* Waves */}
                <Card>
                  <CardHeader title="Wave State" subtitle="At departure" />
                  {loading ? (
                    <div className="h-24 rounded-xl bg-slate-800/50 shimmer" />
                  ) : currentWindow ? (
                    <WaveVisualization
                      height={currentWindow.waveHeight}
                      period={currentWindow.wavePeriod}
                    />
                  ) : null}
                </Card>
              </div>
            )}

            {/* Weather Timeline */}
            {analyzed && (
              <Card>
                <CardHeader
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                    </svg>
                  }
                  title="Weather Timeline"
                  subtitle="Wind and wave forecast during passage"
                />
                {loading ? (
                  <div className="space-y-2">
                    <div className="h-4 rounded shimmer bg-slate-800/50" />
                    <div className="h-20 rounded-xl shimmer bg-slate-800/50" />
                  </div>
                ) : analysis ? (
                  <WeatherTimeline
                    windows={analysis.weatherWindows}
                    etaHours={analysis.etaHours}
                  />
                ) : null}
              </Card>
            )}

            {/* AI Summary */}
            {analyzed && (
              <Card glow>
                <CardHeader
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  }
                  title="AI Captain's Briefing"
                  subtitle="Passage analysis & recommendations"
                />
                {analysis ? (
                  <AISummaryPanel
                    summary={analysis.aiSummary}
                    warnings={analysis.warnings}
                    recommendations={analysis.recommendations}
                    loading={loading}
                  />
                ) : null}
              </Card>
            )}
          </div>
        </div>

        {/* Crossing stats full width */}
        {analysis && !loading && (
          <div className="mt-5">
            <Card>
              <CardHeader
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                }
                title="Crossing Summary"
                subtitle={`${analysis.departure.name} → ${analysis.destination.name}`}
              />
              <CrossingStats analysis={analysis} />
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
