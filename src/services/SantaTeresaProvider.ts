import { ForecastPoint, MarinePoint } from '@types';

export class SantaTeresaProvider {
  async getHourly(point: MarinePoint, hours: number = 24): Promise<ForecastPoint[]> {
    console.log('🔍 Starting forecast fetch for:', point, 'hours:', hours);
    
    // Return working demo data immediately
    console.log('🌊 Using demo data for now');
    return this.generateDemoData(point, hours);
  }

  private generateDemoData(point: MarinePoint, hours: number): ForecastPoint[] {
    const forecastData: ForecastPoint[] = [];
    const now = new Date();
    
    for (let i = 0; i < hours; i++) {
      const time = new Date(now.getTime() + i * 60 * 60 * 1000);
      const hourOfDay = time.getHours();
      const isDaytime = hourOfDay >= 6 && hourOfDay <= 18;
      
      forecastData.push({
        timeISO: time.toISOString(),
        waveHeightM: 1.5 + Math.sin(i * 0.3) * 0.8,
        waveDirectionDeg: 250 + Math.sin(i * 0.1) * 20,
        swellPeriodS: 8 + Math.sin(i * 0.2) * 3,
        windSpeedMs: isDaytime ? 8 + Math.sin(i * 0.3) * 4 : 4 + Math.sin(i * 0.2) * 2,
        windDirDeg: 250 + Math.sin(i * 0.1) * 20,
        waterTempC: 26 + Math.sin(i * 0.05) * 1,
        source: 'demo-santa-teresa'
      });
    }
    
    console.log('✅ Demo data generated:', forecastData.length, 'points');
    return forecastData;
  }
}
