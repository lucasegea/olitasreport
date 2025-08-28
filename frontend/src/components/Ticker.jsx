import React from 'react';

export const Ticker = () => {
  const tickerItems = [
    "🏄‍♂️ Live from Malibu: Perfect 4ft waves breaking now",
    "🌊 Pipeline Alert: 6-8ft swells incoming tomorrow morning",
    "☀️ Conditions Update: Light offshore winds at Bells Beach",
    "🏆 Surf Contest: World Championship starting next week at J-Bay",
    "📱 New Feature: Mobile app now available for iOS and Android",
    "⚡ Flash Sale: 30% off premium surf gear at partner stores"
  ];

  return (
    <div className="bg-teal-600 text-white py-2 overflow-hidden">
      <div className="whitespace-nowrap animate-marquee">
        <span className="mx-8 font-medium">
          {tickerItems.join(' • ')}
        </span>
      </div>
    </div>
  );
};