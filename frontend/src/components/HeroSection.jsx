import React from 'react';
import { Button } from './ui/button';
import { Play, MapPin } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-teal-50/30 to-white dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-medium mb-6 border border-teal-200/50 dark:border-teal-700/50">
            <div className="w-2 h-2 bg-teal-500 rounded-full mr-2 animate-pulse"></div>
            Live Surf Conditions
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-slate-800 dark:text-white leading-tight">
            Watch the Waves
            <span className="block text-teal-600 dark:text-teal-400 mt-2">Live & Real-Time</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience the ocean through our network of live surf cameras and get accurate wave forecasts 
            to plan your perfect surf session.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Live Cameras
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-teal-600 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/20 px-8 py-3 text-lg font-medium transition-all duration-300"
            >
              <MapPin className="w-5 h-5 mr-2" />
              View Forecast
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">24/7</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Live Monitoring</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">15+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Camera Locations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">HD</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Quality Streams</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-teal-200/20 dark:bg-teal-800/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-cyan-200/20 dark:bg-cyan-800/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </section>
  );
};