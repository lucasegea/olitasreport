import { Ad } from '@types';

export default function AdSidebar({ ad }: { ad?: Ad }) {
  if (!ad) return null;
  return (
    <aside className="card p-2 bg-gradient-to-br from-sky-400/10 via-indigo-400/10 to-purple-400/10">
      {/* TODO(ads): replace placeholders with inventory + time/category targeting. */}
      <a href={ad.href ?? '#'} target={ad.href ? '_blank' : undefined} rel={ad.href ? 'noopener noreferrer' : undefined} className="block rounded-xl border border-white/10 overflow-hidden group">
        <img src={ad.mediaUrl} alt={ad.alt} className="w-full h-auto opacity-90 group-hover:opacity-100 transition" loading="lazy" />
      </a>
    </aside>
  );
}


