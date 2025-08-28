import React from 'react';
import { ForecastPoint } from '@types';

interface ForecastPanelProps {
  forecast: ForecastPoint[];
  isLoading?: boolean;
}

const ForecastPanel: React.FC<ForecastPanelProps> = ({ forecast, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
        <div className="animate-pulse">
          <div className="h-6 bg-white/20 rounded mb-4"></div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-16 bg-white/20 rounded"></div>
              ))}
            </div>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-20 bg-white/20 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!forecast || forecast.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
        <div className="text-center text-white/60">
          <p>No hay datos de pronóstico disponibles</p>
        </div>
      </div>
    );
  }

  const currentPoint = forecast[0];
  const nextDays = forecast.slice(1, 4); // Next 3 days

  const getSourceDisplay = (source: string) => {
    switch (source) {
      case 'open-meteo-marine': return 'Open-Meteo Marine';
      case 'open-meteo-weather': return 'Open-Meteo Weather';
      case 'windguru-santa-teresa': return 'Windguru Santa Teresa';
      case 'surfline-santa-teresa': return 'Surfline Santa Teresa';
      case 'demo-santa-teresa': return 'Santa Teresa Demo';
      default: return source;
    }
  };

  const formatWindDirection = (degrees: number): string => {
    if (degrees === 0) return '0°';
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return `${degrees}° ${directions[index]}`;
  };

  const formatWaveHeight = (height: number): string => {
    if (height === 0) return '0.0m';
    return `${height.toFixed(1)}m`;
  };

  const formatWindSpeed = (speed: number): string => {
    if (speed === 0) return '0kt';
    return `${Math.round(speed)}kt`;
  };

  const formatTemperature = (temp: number): string => {
    if (temp === 0) return '0°';
    return `${Math.round(temp)}°`;
  };

  const formatPeriod = (period: number): string => {
    if (period === 0) return '0s';
    return `${Math.round(period)}s`;
  };

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">PRONÓSTICO</h2>
        <p className="text-white/60 text-sm">
          Pronóstico por {getSourceDisplay(currentPoint.source)}
        </p>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Current Conditions */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-white/80 mb-4">Condiciones Actuales</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {/* Temperature */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-amber-400/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12a3 3 0 11-6 0 3 3 0 016 0zM17 6.3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
              </div>
              <div className="text-2xl font-bold text-white">
                {formatTemperature(currentPoint.waterTempC || 0)}
              </div>
              <div className="text-sm text-white/60">Temperatura</div>
            </div>

            {/* Wave Height */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-blue-400/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                  </svg>
                </div>
              </div>
              <div className="text-2xl font-bold text-white">
                {formatWaveHeight(currentPoint.waveHeightM || 0)}
              </div>
              <div className="text-sm text-white/60">Altura Olas</div>
            </div>

            {/* Wind */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-cyan-400/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                  </svg>
                </div>
              </div>
              <div className="text-2xl font-bold text-white">
                {formatWindSpeed(currentPoint.windSpeedMs || 0)}
              </div>
              <div className="text-sm text-white/60">Viento</div>
            </div>

            {/* Humidity */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-blue-400/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3.707 2.293a1 1 0 00-1.414 1.414l6.921 6.922a2.5 2.5 0 01.649 1.953l-1.378 4.773a1 1 0 00.93 1.273l4.773-1.378a2.5 2.5 0 011.953.649l6.922 6.921a1 1 0 001.414-1.414l-.293-.293a1 1 0 00-1.414 0L13.5 15.793a.5.5 0 01-.854-.353l1.378-4.773a1 1 0 00-.93-1.273l-4.773 1.378a.5.5 0 01-1.953-.649L3.707 2.293z"/>
                  </svg>
                </div>
              </div>
              <div className="text-2xl font-bold text-white">
                {currentPoint.windDirDeg ? formatWindDirection(currentPoint.windDirDeg) : '0°'}
              </div>
              <div className="text-sm text-white/60">Dirección</div>
            </div>

            {/* Visibility */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-purple-400/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                  </svg>
                </div>
              </div>
              <div className="text-2xl font-bold text-white">
                {formatPeriod(currentPoint.swellPeriodS || 0)}
              </div>
              <div className="text-sm text-white/60">Período</div>
            </div>

            {/* Tide */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-green-400/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                  </svg>
                </div>
              </div>
              <div className="text-2xl font-bold text-white">
                {currentPoint.waveDirectionDeg ? formatWindDirection(currentPoint.waveDirectionDeg) : '0°'}
              </div>
              <div className="text-sm text-white/60">Dirección Olas</div>
            </div>
          </div>
        </div>

        {/* Right Column: Next Days */}
        <div className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-white/80 mb-4">Próximos Días</h3>
          <div className="space-y-4">
            {nextDays.map((day, index) => {
              const date = new Date(day.timeISO);
              const dayNames = ['Hoy', 'Mañana', 'Viernes'];
              const dayName = dayNames[index] || date.toLocaleDateString('es-ES', { weekday: 'long' });
              
              return (
                <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-yellow-400/20 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold text-white">{dayName}</div>
                        <div className="text-sm text-white/60">
                          {day.waterTempC && day.waterTempC > 0 ? 'Soleado' : 'Nublado'}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-white">
                        {formatTemperature(day.waterTempC || 0)}
                      </div>
                      <div className="text-sm text-white/60">
                        {formatWaveHeight(day.waveHeightM || 0)} • {formatWindSpeed(day.windSpeedMs || 0)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForecastPanel;


