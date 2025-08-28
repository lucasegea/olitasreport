import { Camera } from '@types';
import CameraSwitcher from './CameraSwitcher';
import { useState, useRef, useEffect } from 'react';
import { useMisolasStream } from '@hooks/useMisolasStream';

type Props = {
  camera: Camera;
  cameras: Camera[];
  onChangeCamera: (camera: Camera) => void;
};

export default function LiveVideo({ camera, onChangeCamera, cameras }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { data: streamData, loading } = useMisolasStream();

  // Add logging to see what we're receiving
  useEffect(() => {
    console.log('🎥 LiveVideo received streamData:', streamData);
    console.log('🔗 Stream URL in LiveVideo:', streamData?.streamUrl);
    console.log('📊 Full streamData object:', JSON.stringify(streamData, null, 2));
  }, [streamData]);

  // Ensure video always plays when stream is available
  useEffect(() => {
    if (streamData?.streamUrl && videoRef.current) {
      console.log('🎥 Forcing video to play...');
      videoRef.current.play().then(() => {
        console.log('✅ Video play successful');
        setIsPlaying(true);
      }).catch((error) => {
        console.error('❌ Video play failed:', error);
      });
    }
  }, [streamData]);

  // Handle play/pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Handle fullscreen
  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (!isFullscreen) {
        if (videoRef.current.requestFullscreen) {
          videoRef.current.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  // Update video source when stream data changes
  useEffect(() => {
    if (videoRef.current && streamData?.streamUrl) {
      videoRef.current.src = streamData.streamUrl;
      console.log('🎥 Video source updated:', streamData.streamUrl);
    }
  }, [streamData]);

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <section aria-label="Live camera" className="card overflow-hidden">
      <div className="aspect-video relative bg-gradient-to-br from-sky-400/10 via-indigo-400/10 to-purple-400/10">
        {/* Loading State */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="text-white text-lg">🎥 Cargando cámara...</div>
          </div>
        )}

        {/* Live Indicator - always show, small and translucent, says 'LIVE' */}
        <div className="absolute top-3 left-3 bg-red-500/30 text-white/80 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase shadow z-20 select-none pointer-events-none">
          ● LIVE
        </div>

        {/* Live Video Stream or GIF */}
        {streamData?.streamUrl && !loading && (
          streamData.streamUrl.endsWith('.gif') ? (
            <img
              src={streamData.streamUrl}
              alt="Surf cam GIF"
              className="absolute inset-0 h-full w-full object-cover z-10"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <video 
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover opacity-100 z-10"
              muted
              playsInline
              autoPlay
              loop
              aria-hidden={false}
              onLoadedData={() => {
                setIsPlaying(true);
              }}
              onError={(e) => console.error('❌ Video error:', e)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          )
        )}

        {/* Surf Spot Buttons - bottom right, soft accent colors, visually similar */}
        <div className="absolute bottom-4 right-4 flex gap-2 z-20">
          <button className="px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-100 font-semibold text-xs shadow border border-cyan-300/40 ring-2 ring-cyan-300/30">Santa Teresa</button>
          <button className="px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-100/70 font-semibold text-xs shadow border border-cyan-300/10">Playa Hermosa</button>
          <button className="px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-100/70 font-semibold text-xs shadow border border-cyan-300/10">Pavones</button>
        </div>

        {/* Fallback Poster Image - only show when no stream */}
        {!streamData?.streamUrl && !loading && (
          <img
            src={camera.posterUrl}
            alt={`${camera.name} live camera poster`} 
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        )}

        {/* Stream Status */}
        {streamData?.status && (
          <div className="absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-xs">
            {streamData.status === 'online' ? '🟢 Online' : 
             streamData.status === 'offline' ? '🔴 Offline' : '⚠️ Error'}
          </div>
        )}

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between bg-gradient-to-t from-black/40 to-transparent text-text-base">
          <div className="flex items-center gap-2">
            <button 
              onClick={togglePlay} 
              className="btn-neo" 
              aria-pressed={isPlaying}
              disabled={!streamData?.streamUrl}
            >
              {isPlaying ? '⏸️ Pause' : '▶️ Play'}
            </button>
            <button 
              onClick={toggleFullscreen} 
              className="btn-neo"
              disabled={!streamData?.streamUrl}
            >
              {isFullscreen ? '⏹️ Exit' : '🔍 Zoom'}
            </button>
          </div>
          <CameraSwitcher cameras={cameras} activeId={camera.id} onChange={onChangeCamera} />
        </div>

        {/* Stream Info */}
        {streamData?.lastUpdate && (
          <div className="absolute bottom-3 left-3 bg-black/50 text-white px-2 py-1 rounded text-xs">
            📡 {new Date(streamData.lastUpdate).toLocaleTimeString()}
          </div>
        )}
      </div>
    </section>
  );
}


