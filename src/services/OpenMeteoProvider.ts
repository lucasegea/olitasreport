import { ForecastProvider } from './ForecastProvider';
import { ForecastPoint, MarinePoint } from '@types';

const BASE = 'https://marine-api.open-meteo.com/v1/marine';

export class OpenMeteoProvider implements ForecastProvider {
  async getHourly({ lat, lon }: MarinePoint, hours: number = 168): Promise<ForecastPoint[]> {
    const url = `${BASE}?latitude=${lat}&longitude=${lon}`
      + `&hourly=wave_height,wave_direction,wave_period,wind_speed,wind_direction,water_temperature`
      + `&forecast_days=${Math.ceil(hours/24)}&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Open-Meteo error ${res.status}`);
    const json = await res.json();

    const t = json?.hourly?.time as string[] | undefined;
    if (!t) return [];
    const wh = json.hourly.wave_height as number[] | undefined;
    const wd = json.hourly.wave_direction as number[] | undefined;
    const wp = json.hourly.wave_period as number[] | undefined;
    const ws = json.hourly.wind_speed as number[] | undefined;
    const wdd = json.hourly.wind_direction as number[] | undefined;
    const wt = json.hourly.water_temperature as number[] | undefined;

    return t.map((timeISO, i) => ({
      timeISO,
      waveHeightM: wh?.[i],
      waveDirectionDeg: wd?.[i],
      swellPeriodS: wp?.[i],
      windSpeedMs: ws?.[i],
      windDirDeg: wdd?.[i],
      waterTempC: wt?.[i],
      source: 'open-meteo'
    }));
  }
}


