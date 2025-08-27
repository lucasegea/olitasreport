import { Camera } from '@types';
import CameraSwitcher from './CameraSwitcher';
import { useState } from 'react';

type Props = {
  camera: Camera;
  cameras: Camera[];
  onChangeCamera: (camera: Camera) => void;
};

export default function LiveVideo({ camera, onChangeCamera, cameras }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section aria-label="Live camera" className="card overflow-hidden">
      <div className="aspect-video relative bg-gradient-to-br from-sky-400/10 via-indigo-400/10 to-purple-400/10">
        {/* TODO(video): plug RTSP/HTTP stream. */}
        <img
          src={camera.posterUrl}
          alt={`${camera.name} live camera poster`} 
          className={`absolute inset-0 h-full w-full object-cover transition-opacity ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
          loading="lazy"
        />
        <video 
          className={`absolute inset-0 h-full w-full object-cover ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
          muted
          playsInline
          aria-hidden={!isPlaying}
        />
        <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between bg-gradient-to-t from-black/40 to-transparent text-text-base">
          <div className="flex items-center gap-2">
            <button onClick={() => setIsPlaying((v) => !v)} className="btn-neo" aria-pressed={isPlaying}>{isPlaying ? 'Pause' : 'Play'}</button>
            <button className="btn-neo">Zoom</button>
          </div>
          <CameraSwitcher cameras={cameras} activeId={camera.id} onChange={onChangeCamera} />
        </div>
      </div>
    </section>
  );
}


