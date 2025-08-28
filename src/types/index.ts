export type Camera = { id: string; name: string; posterUrl: string };

export type Forecast = {
  waveHeightM: number; 
  windDirDeg: number; 
  wavePeriodS: number;
  waterTempC: number; 
  weather: 'sunny'|'cloudy'|'rain'
};

export type Sponsor = { id: string; name: string; logoUrl: string; href?: string };

export type Ad = { id: string; kind: 'side'|'bottom'|'popup'|'carousel'; mediaUrl: string; alt: string; href?: string };

export type MarinePoint = { lat: number; lon: number };

export type ForecastPoint = {
  timeISO: string;
  waveHeightM?: number;
  swellPeriodS?: number;
  waveDirectionDeg?: number;
  windSpeedMs?: number;
  windDirDeg?: number;
  waterTempC?: number;
  source: 'open-meteo-marine' | 'open-meteo-weather' | 'demo-santa-teresa' | 'windguru-santa-teresa' | 'surfline-santa-teresa';
};

// Extended marine forecast shape for Storm Glass integration
export type StormGlassForecast = {
  timeISO: string;
  waveHeightM?: number;
  waveDirectionDeg?: number;
  wavePeriodS?: number;
  swellHeightM?: number;
  swellDirectionDeg?: number;
  swellPeriodS?: number;
  waterTempC?: number;
  windSpeedMs?: number;
  windDirDeg?: number;
  source: 'storm-glass';
};


