import { StormGlassForecast } from '@types';

const ENDPOINT = 'https://api.stormglass.io/v2/weather/point';
const DEFAULT_SOURCE = 'noaa';

export class StormGlassProvider {
  // TODO: expose lat/lng via configuration for other beaches
  async getHourly(hoursAhead = 24 * 7) {
    const lat = 9.6477;
    const lng = -85.1670;
    const now = new Date();
    const end = new Date(now.getTime() + hoursAhead * 60 * 60 * 1000);

    const params = [
      'waveHeight','waveDirection','wavePeriod',
      'swellHeight','swellDirection','swellPeriod',
      'waterTemperature','windSpeed','windDirection'
    ].join(',');

    const url = `${ENDPOINT}?lat=${lat}&lng=${lng}`
      + `&params=${encodeURIComponent(params)}`
      + `&start=${Math.floor(now.getTime() / 1000)}`
      + `&end=${Math.floor(end.getTime() / 1000)}`
      + `&source=${DEFAULT_SOURCE}`;

    const apiKey = import.meta.env.VITE_STORMGLASS_API_KEY || 'c5e11724-831b-11f0-a246-0242ac130006-c5e1179c-831b-11f0-a246-0242ac130006';
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': apiKey,
        'Accept': 'application/json'
      },
      cache: 'no-store'
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`Storm Glass error ${res.status}: ${text || res.statusText}`);
    }
    const json = await res.json();

    const hours = (json?.hours ?? []) as any[];
    const out: StormGlassForecast[] = hours.map((h: any) => {
      const pick = (obj: any, key: string): number | undefined => {
        const v = obj?.[key]?.[DEFAULT_SOURCE];
        return typeof v === 'number' ? v : undefined;
      };
      return {
        timeISO: h.time,
        waveHeightM: pick(h, 'waveHeight'),
        waveDirectionDeg: pick(h, 'waveDirection'),
        wavePeriodS: pick(h, 'wavePeriod'),
        swellHeightM: pick(h, 'swellHeight'),
        swellDirectionDeg: pick(h, 'swellDirection'),
        swellPeriodS: pick(h, 'swellPeriod'),
        waterTempC: pick(h, 'waterTemperature'),
        windSpeedMs: pick(h, 'windSpeed'),
        windDirDeg: pick(h, 'windDirection'),
        source: 'storm-glass'
      };
    });

    return out;
  }
}


