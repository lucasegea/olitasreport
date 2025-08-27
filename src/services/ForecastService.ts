import { ForecastProvider } from './ForecastProvider';
import { OpenMeteoProvider } from './OpenMeteoProvider';
import { Forecast, ForecastPoint, MarinePoint } from '@types';
import { simulateForecast } from './simData';

type ProviderKey = 'sim' | 'open-meteo' | 'storm-glass';

function getProvider(key: ProviderKey): ForecastProvider | null {
  switch (key) {
    case 'open-meteo':
      return new OpenMeteoProvider();
    default:
      return null;
  }
}

export class ForecastService {
  constructor(private readonly providerKey: ProviderKey) {}

  async getCurrent(point: MarinePoint): Promise<Forecast & { source: ForecastPoint['source'] | 'sim' } > {
    const provider = getProvider(this.providerKey);
    if (!provider) {
      const f = simulateForecast();
      return { ...f, source: 'sim' } as const;
    }
    try {
      const arr = await provider.getHourly(point, 24);
      const nowOrNext = arr[0];
      if (!nowOrNext) throw new Error('no data');
      const mapped: Forecast = {
        waveHeightM: nowOrNext.waveHeightM ?? 0,
        wavePeriodS: nowOrNext.swellPeriodS ?? 0,
        windDirDeg: nowOrNext.windDirDeg ?? 0,
        waterTempC: nowOrNext.waterTempC ?? 0,
        weather: 'sunny'
      };
      return { ...mapped, source: nowOrNext.source };
    } catch (e) {
      const f = simulateForecast();
      return { ...f, source: 'sim' } as const;
    }
  }
}


