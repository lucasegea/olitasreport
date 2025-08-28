import { Camera } from '@types';

type Props = {
  cameras: Camera[];
  activeCameraId: string;
  onSelect: (camera: Camera) => void;
  onToggleTheme: () => void;
  isDark: boolean;
};

export default function HeaderNav({ cameras, activeCameraId, onSelect, onToggleTheme, isDark }: Props) {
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
        <button
          className="ml-4 btn-neo"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
          title={isDark ? 'Modo claro' : 'Modo oscuro'}
        >
          {isDark ? (
            <span role="img" aria-label="Sol">🌞</span>
          ) : (
            <span role="img" aria-label="Luna">🌙</span>
          )}
        </button>
      </div>
    </header>
  );
}


