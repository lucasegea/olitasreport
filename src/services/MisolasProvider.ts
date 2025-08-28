export interface MisolasCameraData {
  streamUrl: string;
  isLive: boolean;
  lastUpdate: string;
  status: 'online' | 'offline' | 'error';
}

export class MisolasProvider {
  async getLiveStream(): Promise<MisolasCameraData> {
    console.log('🎥 Using working GIF from port 5173');
    
    // Use the working URL from port 5173
    return {
      streamUrl: 'http://localhost:5173/images/surf-cam.gif', // Working URL
      isLive: false,
      lastUpdate: new Date().toISOString(),
      status: 'online'
    };
  }
}
