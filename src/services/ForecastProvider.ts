import { ForecastPoint, MarinePoint } from '@types';

export interface ForecastProvider {
  getHourly(point: MarinePoint, hours: number): Promise<ForecastPoint[]>;
}


