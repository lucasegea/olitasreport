import { useMemo, useState, useEffect } from 'react';
import HeaderNav from './HeaderNav';
import LiveVideo from './LiveVideo';
import ForecastPanel from './ForecastPanel';
import AdSidebar from './ads/AdSidebar';
import AdBottom from './ads/AdBottom';
import SponsorsCarousel from './ads/SponsorsCarousel';
import Footer from './Footer';
import { adInventory, cameras, sponsors } from '@services/simData';
import { useRotation } from '@hooks/useRotation';
import { useStormGlassForecast } from '@hooks/useStormGlassForecast';
import type { Ad, Camera } from '@types';

export default function AppShell() {
  const [activeCamera, setActiveCamera] = useState<Camera>(cameras[0]);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const handleToggleTheme = () => setIsDark((d) => !d);
  
  // Fetch forecast data
  const { data: forecast, error, loading } = useStormGlassForecast(24);

  // Rotate ads
  const sideAds = useMemo(() => adInventory.filter(a => a.kind === 'side'), []);
  const bottomAds = useMemo(() => adInventory.filter(a => a.kind === 'bottom'), []);
  const popupAds = useMemo(() => adInventory.filter(a => a.kind === 'popup'), []);

  const sideRotation = useRotation<Ad>(sideAds, { intervalMs: 30_000, byTimeOfDay: true });
  const bottomRotation = useRotation<Ad>(bottomAds, { intervalMs: 30_000 });

  // Popup removed per request

  return (
    <div className="min-h-full flex flex-col">
      <HeaderNav
        cameras={cameras}
        activeCameraId={activeCamera.id}
        onSelect={(c) => setActiveCamera(c)}
        onToggleTheme={handleToggleTheme}
        isDark={isDark}
      />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 py-6">
          <section className="lg:col-span-8 space-y-6">
            <LiveVideo camera={activeCamera} onChangeCamera={setActiveCamera} cameras={cameras} />
            <ForecastPanel forecast={forecast || []} isLoading={loading} />
            <SponsorsCarousel sponsors={sponsors} />
            <AdBottom ad={bottomRotation.current} />
          </section>
          <aside className="hidden lg:block lg:col-span-4">
            <div>
              <AdSidebar ad={sideRotation.current} />
            </div>
          </aside>
        </div>
      </main>
      <Footer />
      {/* Popup removed */}
    </div>
  );
}


