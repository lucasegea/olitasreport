import { Ad, Camera, Forecast, Sponsor } from '@types';

const rand = (min: number, max: number): number => Number((Math.random() * (max - min) + min).toFixed(1));
const choice = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const cameras: Camera[] = [
  { id: 'main', name: 'Pico Central', posterUrl: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop' },
  { id: 'north', name: 'Playa Hermosa', posterUrl: 'https://images.unsplash.com/photo-1505769042583-e9cf4848cd2e?q=80&w=1200&auto=format&fit=crop' },
  { id: 'south', name: 'Mal País', posterUrl: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop' }
];

export function simulateForecast(): Forecast {
  // Santa Teresa ranges: waves 0.5–2.5m, period 7–16s, water 24–29°C
  return {
    waveHeightM: Number(rand(0.5, 2.5).toFixed(1)),
    windDirDeg: Math.floor(rand(0, 360)),
    wavePeriodS: Math.floor(rand(7, 16)),
    waterTempC: Number(rand(24, 29).toFixed(1)),
    weather: choice(['sunny', 'cloudy', 'rain']) as Forecast['weather']
  };
}

export const sponsors: Sponsor[] = [
  { id: 's1', name: 'Surf Shop X', logoUrl: 'https://dummyimage.com/240x120/2563eb/ffffff&text=Surf+Shop+X', href: '#' },
  { id: 's2', name: 'Cafe Ola', logoUrl: 'https://dummyimage.com/240x120/111827/ffffff&text=Cafe+Ola', href: '#' },
  { id: 's3', name: 'Board Co', logoUrl: 'https://dummyimage.com/240x120/047857/ffffff&text=Board+Co', href: '#' },
  { id: 's4', name: 'Hostel Mar', logoUrl: 'https://dummyimage.com/240x120/6b7280/ffffff&text=Hostel+Mar', href: '#' }
];

export const adInventory: Ad[] = [
  { id: 'a1', kind: 'side', mediaUrl: 'https://dummyimage.com/300x600/1f2937/ffffff&text=Side+Ad+1', alt: 'Side Ad 1', href: '#' },
  { id: 'a2', kind: 'side', mediaUrl: 'https://dummyimage.com/300x600/374151/ffffff&text=Side+Ad+2', alt: 'Side Ad 2', href: '#' },
  { id: 'a3', kind: 'bottom', mediaUrl: 'https://dummyimage.com/728x90/2563eb/ffffff&text=Bottom+Ad', alt: 'Bottom Ad', href: '#' },
  { id: 'a4', kind: 'popup', mediaUrl: 'https://dummyimage.com/400x300/111827/ffffff&text=Popup+Ad', alt: 'Popup Ad', href: '#' },
  { id: 'a5', kind: 'carousel', mediaUrl: 'https://dummyimage.com/300x150/047857/ffffff&text=Ad+Carousel+1', alt: 'Carousel Ad 1', href: '#' },
  { id: 'a6', kind: 'carousel', mediaUrl: 'https://dummyimage.com/300x150/6b7280/ffffff&text=Ad+Carousel+2', alt: 'Carousel Ad 2', href: '#' }
];


