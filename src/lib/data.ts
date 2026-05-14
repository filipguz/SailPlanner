import { Harbor, CrossingAnalysis, WeatherWindow } from "./types";

export const HARBORS: Harbor[] = [
  {
    id: "larvik",
    name: "Larvik",
    country: "NO",
    countryName: "Norway",
    lat: 59.055,
    lng: 10.027,
    description: "Historic coastal town, excellent departure point for Danish crossings",
    flag: "🇳🇴",
  },
  {
    id: "kristiansand",
    name: "Kristiansand",
    country: "NO",
    countryName: "Norway",
    lat: 58.146,
    lng: 7.996,
    description: "Southern Norway's largest city, gateway to the Skagerak",
    flag: "🇳🇴",
  },
  {
    id: "arendal",
    name: "Arendal",
    country: "NO",
    countryName: "Norway",
    lat: 58.461,
    lng: 8.772,
    description: "Picturesque archipelago harbor with deep-water access",
    flag: "🇳🇴",
  },
  {
    id: "farsund",
    name: "Farsund",
    country: "NO",
    countryName: "Norway",
    lat: 58.096,
    lng: 6.803,
    description: "Sheltered harbor at Lista, excellent staging point",
    flag: "🇳🇴",
  },
  {
    id: "frederikshavn",
    name: "Frederikshavn",
    country: "DK",
    countryName: "Denmark",
    lat: 57.438,
    lng: 10.537,
    description: "Major ferry port, well-equipped marina facilities",
    flag: "🇩🇰",
  },
  {
    id: "skagen",
    name: "Skagen",
    country: "DK",
    countryName: "Denmark",
    lat: 57.724,
    lng: 10.596,
    description: "The tip of Denmark, where two seas meet",
    flag: "🇩🇰",
  },
  {
    id: "hirtshals",
    name: "Hirtshals",
    country: "DK",
    countryName: "Denmark",
    lat: 57.591,
    lng: 9.956,
    description: "Active fishing port with excellent facilities",
    flag: "🇩🇰",
  },
  {
    id: "gothenburg",
    name: "Gothenburg",
    country: "SE",
    countryName: "Sweden",
    lat: 57.706,
    lng: 11.967,
    description: "Sweden's second largest city, vibrant sailing hub",
    flag: "🇸🇪",
  },
  {
    id: "stromstad",
    name: "Strömstad",
    country: "SE",
    countryName: "Sweden",
    lat: 58.934,
    lng: 11.165,
    description: "Border town with excellent archipelago anchorages",
    flag: "🇸🇪",
  },
];

export function generateWeatherWindows(hours: number = 24): WeatherWindow[] {
  const windows: WeatherWindow[] = [];
  const baseTime = new Date();
  baseTime.setMinutes(0, 0, 0);

  const conditions = ["excellent", "good", "good", "moderate", "good", "moderate", "poor"] as const;

  for (let i = 0; i < hours; i++) {
    const t = new Date(baseTime.getTime() + i * 3600000);
    const windBase = 8 + Math.sin(i * 0.3) * 6 + Math.random() * 4;
    const waveBase = 0.4 + Math.sin(i * 0.2) * 0.3 + Math.random() * 0.3;

    let condition: WeatherWindow["condition"];
    if (windBase < 10 && waveBase < 0.5) condition = "excellent";
    else if (windBase < 15 && waveBase < 1.0) condition = "good";
    else if (windBase < 20 && waveBase < 1.5) condition = "moderate";
    else if (windBase < 25 && waveBase < 2.5) condition = "poor";
    else condition = "dangerous";

    windows.push({
      time: t.toISOString(),
      hour: i,
      windSpeed: Math.round(windBase * 10) / 10,
      windDirection: (220 + i * 5 + Math.sin(i * 0.4) * 20) % 360,
      waveHeight: Math.round(waveBase * 10) / 10,
      wavePeriod: 6 + Math.random() * 4,
      visibility: 15 + Math.random() * 10,
      precipitation: Math.max(0, Math.random() - 0.7) * 3,
      condition,
    });
  }

  return windows;
}

export function calculateCrossing(
  departure: Harbor,
  destination: Harbor,
  departureTime: Date,
  speedKnots: number = 7
): CrossingAnalysis {
  const R = 6371;
  const dLat = ((destination.lat - departure.lat) * Math.PI) / 180;
  const dLng = ((destination.lng - departure.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((departure.lat * Math.PI) / 180) *
      Math.cos((destination.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceKm = R * c;
  const distanceNm = distanceKm * 0.539957;

  const etaHours = distanceNm / speedKnots;
  const etaMs = departureTime.getTime() + etaHours * 3600000;
  const etaArrival = new Date(etaMs);

  const weatherWindows = generateWeatherWindows(Math.ceil(etaHours) + 6);
  const relevantWindows = weatherWindows.slice(0, Math.ceil(etaHours));

  const avgWind = relevantWindows.reduce((s, w) => s + w.windSpeed, 0) / relevantWindows.length;
  const maxWave = Math.max(...relevantWindows.map((w) => w.waveHeight));
  const poorWindows = relevantWindows.filter(
    (w) => w.condition === "poor" || w.condition === "dangerous"
  ).length;

  let goNoGo: CrossingAnalysis["goNoGo"];
  let riskLevel: CrossingAnalysis["riskLevel"];
  let comfortScore: number;

  if (avgWind < 12 && maxWave < 1.0 && poorWindows === 0) {
    goNoGo = "GO";
    riskLevel = "low";
    comfortScore = 92;
  } else if (avgWind < 18 && maxWave < 1.8 && poorWindows < 3) {
    goNoGo = "GO";
    riskLevel = "moderate";
    comfortScore = 72;
  } else if (avgWind < 25 && maxWave < 2.5) {
    goNoGo = "CAUTION";
    riskLevel = "high";
    comfortScore = 48;
  } else {
    goNoGo = "NO-GO";
    riskLevel = "extreme";
    comfortScore = 22;
  }

  const nightStart = new Date(departureTime);
  nightStart.setHours(22, 0, 0);
  const nightEnd = new Date(departureTime);
  nightEnd.setDate(nightEnd.getDate() + 1);
  nightEnd.setHours(5, 0, 0);

  const nightSailing =
    departureTime < nightEnd &&
    etaArrival > nightStart;
  const nightHours = nightSailing ? 3 + Math.random() * 4 : 0;

  const fuelEstimate = distanceNm * 1.8;

  const aiSummaries = [
    "Moderate following seas expected after midnight. Increasing NW winds near Danish coast. Comfortable crossing for experienced crew.",
    "Good window forming from 06:00. Steady SW breeze at 12-15 knots throughout. Excellent conditions for a fast passage.",
    "Steep cross-sea expected after 02:00. Consider delaying departure by 6 hours for improved conditions.",
    "High pressure dominating the region. Light variable winds — motoring likely for sections. Excellent visibility throughout.",
  ];

  return {
    departure,
    destination,
    departureTime,
    distanceNm: Math.round(distanceNm * 10) / 10,
    estimatedSpeedKnots: speedKnots,
    etaHours: Math.round(etaHours * 10) / 10,
    etaArrival,
    goNoGo,
    comfortScore,
    riskLevel,
    nightSailing,
    nightHours: Math.round(nightHours * 10) / 10,
    fuelEstimate: Math.round(fuelEstimate),
    weatherWindows,
    aiSummary: aiSummaries[Math.floor(Math.random() * aiSummaries.length)],
    warnings:
      riskLevel === "extreme"
        ? ["Gale force winds forecast", "Wave heights exceeding 3m", "Do not depart"]
        : riskLevel === "high"
        ? ["Deteriorating conditions after 18:00", "Monitor forecasts closely"]
        : [],
    recommendations:
      goNoGo === "GO"
        ? ["Depart at planned time", "File float plan", "Check navlights before dusk"]
        : ["Monitor updated forecast", "Consider alternative departure time"],
  };
}

export const MOCK_ANALYSIS = calculateCrossing(
  HARBORS[0],
  HARBORS[4],
  new Date(Date.now() + 3600000 * 6)
);
