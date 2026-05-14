export interface Harbor {
  id: string;
  name: string;
  country: "NO" | "SE" | "DK";
  countryName: string;
  lat: number;
  lng: number;
  description: string;
  flag: string;
}

export interface WeatherWindow {
  time: string;
  hour: number;
  windSpeed: number;
  windDirection: number;
  waveHeight: number;
  wavePeriod: number;
  visibility: number;
  precipitation: number;
  condition: "excellent" | "good" | "moderate" | "poor" | "dangerous";
}

export interface CrossingAnalysis {
  departure: Harbor;
  destination: Harbor;
  departureTime: Date;
  distanceNm: number;
  estimatedSpeedKnots: number;
  etaHours: number;
  etaArrival: Date;
  goNoGo: "GO" | "CAUTION" | "NO-GO";
  comfortScore: number;
  riskLevel: "low" | "moderate" | "high" | "extreme";
  nightSailing: boolean;
  nightHours: number;
  fuelEstimate: number;
  weatherWindows: WeatherWindow[];
  aiSummary: string;
  warnings: string[];
  recommendations: string[];
}

export type RiskLevel = "low" | "moderate" | "high" | "extreme";
export type GoStatus = "GO" | "CAUTION" | "NO-GO";
