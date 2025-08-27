import { useEffect, useState } from 'react';
import { SantaTeresaProvider } from '@services/SantaTeresaProvider';
import { ForecastPoint } from '@types';

export function useStormGlassForecast(refreshMinutes = 60) {
  const [data, setData] = useState<ForecastPoint[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    const provider = new SantaTeresaProvider();
    const load = async () => {
      setLoading(true);
      try {
        const hours = await provider.getHourly({ lat: 9.6477, lon: -85.1670 }, 24);
        if (!mounted) return;
        setData(hours);
        setError(null);
      } catch (e: any) {
        console.error('Forecast fetch failed:', e);
        if (!mounted) return;
        setError('Forecast unavailable');
        setData(null);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    const id = setInterval(load, refreshMinutes * 60 * 1000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [refreshMinutes]);

  return { data, error, loading } as const;
}


