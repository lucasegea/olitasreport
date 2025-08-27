import { Camera } from '@types';

type Props = {
  cameras: Camera[];
  activeCameraId: string;
  onSelect: (camera: Camera) => void;
};

export default function HeaderNav({ cameras, activeCameraId, onSelect }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-bg/70 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="heading">Olitas Santa Teresa</a>
        <nav aria-label="Cameras">
          <ul className="flex items-center gap-2">
            {cameras.map((c) => (
              <li key={c.id}>
                <button
                  className={`btn-neo ${activeCameraId === c.id ? 'ring-1 ring-cyan-300/30' : ''}`}
                  onClick={() => onSelect(c)}
                  aria-pressed={activeCameraId === c.id}
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}


