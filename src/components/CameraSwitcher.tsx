import { Camera } from '@types';

type Props = {
  cameras: Camera[];
  activeId: string;
  onChange: (camera: Camera) => void;
};

export default function CameraSwitcher({ cameras, activeId, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Switch camera">
      {cameras.map((c) => (
        <button
          key={c.id}
          className={`px-3 py-1.5 rounded-md border text-sm transition ${
            activeId === c.id ? 'bg-brand-600 text-white border-brand-600' : 'bg-white border-gray-200 hover:bg-gray-50'
          }`}
          onClick={() => onChange(c)}
          aria-pressed={activeId === c.id}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}


