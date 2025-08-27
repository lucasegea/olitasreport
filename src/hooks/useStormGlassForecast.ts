import { useEffect, useState } from 'react';
import { StormGlassProvider } from '@services/StormGlassProvider';
import { StormGlassForecast } from '@types';

export function useStormGlassForecast(refreshMinutes = 60) {
  const [data, setData] = useState<StormGlassForecast[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    const provider = new StormGlassProvider();
    const load = async () => {
      setLoading(true);
      try {
        const hours = await provider.getHourly(24 * 7);
        if (!mounted) return;
        setData(hours);
        setError(null);
      } catch (e: any) {
        console.error('Storm Glass fetch failed:', e);
        if (!mounted) return;
        const msg = typeof e?.message === 'string' ? e.message : 'Forecast unavailable';
        setError(msg);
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


