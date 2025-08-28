import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Wind, Waves, Thermometer, Droplet, Cloud, Sun, CloudRain } from 'lucide-react';
import { mockForecastData } from '../utils/mockData';

export const WeatherForecast = () => {
  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'Sunny':
        return <Sun className="w-5 h-5 text-yellow-500" />;
      case 'Partly Cloudy':
        return <Cloud className="w-5 h-5 text-slate-500" />;
      case 'Cloudy':
        return <Cloud className="w-5 h-5 text-slate-600" />;
      case 'Rainy':
        return <CloudRain className="w-5 h-5 text-blue-500" />;
      default:
        return <Sun className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getRatingColor = (rating) => {
    const stars = rating.split('★').length - 1;
    if (stars >= 4) return 'text-green-500';
    if (stars >= 3) return 'text-yellow-500';
    return 'text-orange-500';
  };

  return (
    <section id="forecast" className="py-16 lg:py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Surf & Weather Forecast
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Plan your sessions with accurate wave and weather predictions
          </p>
        </div>

        {/* Current Conditions Card */}
        <div className="max-w-4xl mx-auto mb-8">
          <Card className="p-6 lg:p-8 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 border-teal-200/50 dark:border-teal-700/50 shadow-lg">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Waves className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">3-4 ft</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Wave Height</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Wind className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">5 mph</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Wind Speed</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Thermometer className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">72°F</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Air Temp</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Droplet className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">68°F</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Water Temp</div>
              </div>
            </div>
          </Card>
        </div>

        {/* 5-Day Forecast */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {mockForecastData.map((day, index) => (
            <Card key={index} className="p-4 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="text-center">
                {/* Day & Date */}
                <div className="mb-3">
                  <div className="font-semibold text-slate-800 dark:text-white">{day.day}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">{day.date}</div>
                </div>

                {/* Weather Icon */}
                <div className="flex justify-center mb-3">
                  {getWeatherIcon(day.conditions)}
                </div>

                {/* Temperature */}
                <div className="text-lg font-bold text-slate-800 dark:text-white mb-3">
                  {day.temperature}
                </div>

                {/* Wave Info */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Waves:</span>
                    <span className="font-medium text-slate-800 dark:text-white">{day.waveHeight}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Period:</span>
                    <span className="font-medium text-slate-800 dark:text-white">{day.wavePeriod}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Wind:</span>
                    <span className="font-medium text-slate-800 dark:text-white">{day.windSpeed}</span>
                  </div>
                </div>

                {/* Surf Rating */}
                <Badge 
                  variant="outline" 
                  className={`w-full justify-center ${getRatingColor(day.rating)} border-current`}
                >
                  {day.rating}
                </Badge>
              </div>
            </Card>
          ))}
        </div>

        {/* Extended Forecast Button */}
        <div className="text-center mt-8">
          <button className="text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors duration-200">
            View 14-day extended forecast →
          </button>
        </div>
      </div>
    </section>
  );
};