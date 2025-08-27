import { useEffect, useRef } from 'react';
import { Sponsor } from '@types';

export default function SponsorsCarousel({ sponsors }: { sponsors: Sponsor[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    let offset = 0;
    const speed = 0.5; // subtle
    const step = () => {
      offset -= speed;
      track.style.transform = `translateX(${offset}px)`;
      if (Math.abs(offset) > track.scrollWidth / 2) offset = 0;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const dup = [...sponsors, ...sponsors];

  return (
    <section className="card p-3 overflow-hidden" aria-label="Sponsors">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-sm text-text-muted">Partners</span>
      </div>
      <div className="relative">
        <div ref={trackRef} className="flex gap-6 will-change-transform">
          {dup.map((s, idx) => (
            <a key={`${s.id}-${idx}`} href={s.href ?? '#'} className="shrink-0 rounded-xl border border-white/10 bg-white/[.02] px-4 py-2 group" target={s.href ? '_blank' : undefined} rel={s.href ? 'noopener noreferrer' : undefined}>
              <img src={s.logoUrl} alt={`${s.name} logo`} className="h-16 w-auto object-contain opacity-90 group-hover:opacity-100 transition" loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}


