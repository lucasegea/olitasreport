import React from 'react';
import { Card } from './ui/card';
import { mockSponsorsData } from '../utils/mockData';

export const SponsorsCarousel = () => {
  return (
    <section id="partners" className="py-16 lg:py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Our Partners
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Trusted by the world's leading surf and outdoor brands
          </p>
        </div>

        {/* Sponsors Carousel */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll space-x-8">
            {/* First set of sponsors */}
            {mockSponsorsData.map((sponsor, index) => (
              <Card 
                key={index}
                className="flex-shrink-0 p-6 min-w-[200px] hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer border-slate-200/50 dark:border-slate-700/50"
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">{sponsor.logo}</div>
                  <h3 className="font-bold text-slate-800 dark:text-white mb-1">{sponsor.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{sponsor.category}</p>
                </div>
              </Card>
            ))}
            {/* Duplicate set for seamless scrolling */}
            {mockSponsorsData.map((sponsor, index) => (
              <Card 
                key={`duplicate-${index}`}
                className="flex-shrink-0 p-6 min-w-[200px] hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer border-slate-200/50 dark:border-slate-700/50"
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">{sponsor.logo}</div>
                  <h3 className="font-bold text-slate-800 dark:text-white mb-1">{sponsor.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{sponsor.category}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Partnership CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-2xl p-8 max-w-2xl mx-auto border border-teal-200/50 dark:border-teal-700/50">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
              Become a Partner
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Join our network of premium surf and lifestyle brands to reach passionate surfers worldwide.
            </p>
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};