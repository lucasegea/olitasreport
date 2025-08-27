import { useMemo, useState } from 'react';
import HeaderNav from './HeaderNav';
import LiveVideo from './LiveVideo';
import ForecastPanel from './ForecastPanel';
import AdSidebar from './ads/AdSidebar';
import AdBottom from './ads/AdBottom';
import SponsorsCarousel from './ads/SponsorsCarousel';
import Footer from './Footer';
import { adInventory, cameras, sponsors } from '@services/simData';
import { useRotation } from '@hooks/useRotation';
import type { Ad, Camera } from '@types';

export default function AppShell() {
  const [activeCamera, setActiveCamera] = useState<Camera>(cameras[0]);
  

  // Rotate ads
  const sideAds = useMemo(() => adInventory.filter(a => a.kind === 'side'), []);
  const bottomAds = useMemo(() => adInventory.filter(a => a.kind === 'bottom'), []);
  const popupAds = useMemo(() => adInventory.filter(a => a.kind === 'popup'), []);

  const sideRotation = useRotation<Ad>(sideAds, { intervalMs: 30_000, byTimeOfDay: true });
  const bottomRotation = useRotation<Ad>(bottomAds, { intervalMs: 30_000 });

  // Popup removed per request

  return (
    <div className="min-h-full flex flex-col">
      <HeaderNav cameras={cameras} activeCameraId={activeCamera.id} onSelect={(c) => setActiveCamera(c)} />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 py-6">
          <section className="lg:col-span-8 space-y-6">
            <LiveVideo camera={activeCamera} onChangeCamera={setActiveCamera} cameras={cameras} />
            <ForecastPanel />
            <SponsorsCarousel sponsors={sponsors} />
            <AdBottom ad={bottomRotation.current} />
          </section>

          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24">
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


