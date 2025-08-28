import { useState, useEffect } from 'react';
import { MisolasProvider, MisolasCameraData } from '@services/MisolasProvider';

export function useMisolasStream() {
  const [data, setData] = useState<MisolasCameraData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const provider = new MisolasProvider();
    
    const fetchStream = async () => {
      try {
        setLoading(true);
        
        console.log('🎥 Starting to fetch Misolas stream...');
        const streamData = await provider.getLiveStream();
        
        console.log('✅ Misolas stream data received:', streamData);
        console.log('🔗 Stream URL:', streamData.streamUrl);
        console.log('📊 Full data object:', JSON.stringify(streamData, null, 2));
        
        setData(streamData);
        
      } catch (err) {
        console.error('❌ Error loading Misolas stream:', err);
        // Set fallback data
        setData({
          streamUrl: 'http://localhost:5173/images/surf-cam.gif',
          isLive: false,
          lastUpdate: new Date().toISOString(),
          status: 'online'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStream();
  }, []);

  return { data, loading, error: null };
}
