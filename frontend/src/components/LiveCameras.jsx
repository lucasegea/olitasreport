import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Play, Maximize, MapPin, Users } from 'lucide-react';
import { mockCameraData } from '../utils/mockData';

export const LiveCameras = () => {
  const [selectedCamera, setSelectedCamera] = useState(0);

  return (
    <section id="cameras" className="py-16 lg:py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Live Surf Cameras
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Watch real-time conditions at the world's best surf spots
          </p>
        </div>

        {/* Camera Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {mockCameraData.map((camera, index) => (
            <Button
              key={index}
              variant={selectedCamera === index ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCamera(index)}
              className={`transition-all duration-300 ${
                selectedCamera === index
                  ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg'
                  : 'border-teal-600/30 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/20'
              }`}
            >
              <MapPin className="w-4 h-4 mr-1" />
              {camera.name}
            </Button>
          ))}
        </div>

        {/* Main Camera Display */}
        <div className="max-w-6xl mx-auto">
          <Card className="overflow-hidden shadow-2xl border-slate-200/50 dark:border-slate-700/50">
            <div className="relative aspect-video bg-slate-100 dark:bg-slate-800">
              {/* Camera Stream */}
              <img
                src="https://customer-assets.emergentagent.com/job_ocean-eye/artifacts/k0t47sbk_surf-cam.gif"
                alt={mockCameraData[selectedCamera].name}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay Controls */}
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-red-500 text-white border-0 animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                  LIVE
                </Badge>
                <Badge variant="secondary" className="bg-black/50 text-white border-0 backdrop-blur-sm">
                  <Users className="w-3 h-3 mr-1" />
                  {mockCameraData[selectedCamera].viewers}
                </Badge>
              </div>

              <div className="absolute top-4 right-4 flex gap-2">
                <Button size="sm" variant="secondary" className="bg-black/50 text-white border-0 backdrop-blur-sm hover:bg-black/70">
                  <Play className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="secondary" className="bg-black/50 text-white border-0 backdrop-blur-sm hover:bg-black/70">
                  <Maximize className="w-4 h-4" />
                </Button>
              </div>

              {/* Camera Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/60 backdrop-blur-md rounded-lg p-4 text-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg mb-1">{mockCameraData[selectedCamera].name}</h3>
                      <p className="text-sm text-slate-200 mb-2">{mockCameraData[selectedCamera].location}</p>
                      <div className="flex gap-4 text-xs text-slate-300">
                        <span>Wave Height: {mockCameraData[selectedCamera].waveHeight}</span>
                        <span>Wind: {mockCameraData[selectedCamera].wind}</span>
                        <span>Temp: {mockCameraData[selectedCamera].temperature}</span>
                      </div>
                    </div>
                    <Badge 
                      className={`${
                        mockCameraData[selectedCamera].conditions === 'Excellent' ? 'bg-green-500' :
                        mockCameraData[selectedCamera].conditions === 'Good' ? 'bg-yellow-500' :
                        'bg-orange-500'
                      } text-white border-0`}
                    >
                      {mockCameraData[selectedCamera].conditions}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Camera Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {mockCameraData.map((camera, index) => (
              <Card 
                key={index}
                className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  selectedCamera === index ? 'ring-2 ring-teal-500 shadow-lg' : ''
                }`}
                onClick={() => setSelectedCamera(index)}
              >
                <div className="aspect-video relative bg-slate-100 dark:bg-slate-800 rounded-t-lg overflow-hidden">
                  <img
                    src="https://customer-assets.emergentagent.com/job_ocean-eye/artifacts/k0t47sbk_surf-cam.gif"
                    alt={camera.name}
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-red-500 text-white border-0 text-xs">
                      LIVE
                    </Badge>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-1">{camera.name}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{camera.waveHeight}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};