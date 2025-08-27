import { useStormGlassForecast } from '@hooks/useStormGlassForecast';

export default function ForecastPanel() {
  // TODO(forecast): feature flag to switch provider (storm-glass | open-meteo)
  const { data, error, loading } = useStormGlassForecast(60);
  const current = data?.[0];

  const getSourceDisplay = (source: string) => {
    switch (source) {
      case 'open-meteo': return 'Open-Meteo';
      case 'santa-teresa-sim': return 'Santa Teresa Data';
      default: return source;
    }
  };

  return (
    <section className="card p-4" aria-live="polite">
      <div className="flex items-center justify-between mb-3">
        <h2 className="heading">Forecast</h2>
        <p className="text-sm text-text-muted">
          Forecast by {current ? getSourceDisplay(current.source) : 'Loading...'}
        </p>
      </div>

      {loading && (
        <div className="text-sm text-text-muted">Loading forecast…</div>
      )}
      {error && !loading && (
        <div className="text-sm text-text-muted">Forecast unavailable</div>
      )}
      {!loading && !error && current && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-white/10 p-3 bg-white/[.02]">
            <div className="text-xs text-text-muted">Wave height</div>
            <div className="metric text-text-base">{(current.waveHeightM ?? 0).toFixed(1)} m</div>
          </div>
          <div className="rounded-xl border border-white/10 p-3 bg-white/[.02]">
            <div className="text-xs text-text-muted">Period</div>
            <div className="metric text-text-base">{Math.round(current.swellPeriodS ?? 0)}s</div>
          </div>
          <div className="rounded-xl border border-white/10 p-3 bg-white/[.02]">
            <div className="text-xs text-text-muted">Water temp</div>
            <div className="metric text-text-base">{(current.waterTempC ?? 0).toFixed(1)}°C</div>
          </div>
          <div className="rounded-xl border border-white/10 p-3 bg-white/[.02]">
            <div className="text-xs text-text-muted">Wind</div>
            <div className="metric text-text-base">{Math.round(current.windSpeedMs ?? 0)} m/s · {Math.round(current.windDirDeg ?? 0)}°</div>
          </div>
        </div>
      )}
    </section>
  );
}


