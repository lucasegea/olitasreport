import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { X } from 'lucide-react';

export const AdvertisingBanners = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds (ephemeral ad)
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      {/* Side Banner */}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <Card className="w-24 h-96 bg-gradient-to-b from-teal-100 to-cyan-100 dark:from-teal-900/30 dark:to-cyan-900/30 border-teal-200/50 dark:border-teal-700/50 p-4 cursor-pointer hover:shadow-lg transition-all duration-300">
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="text-xs text-slate-600 dark:text-slate-400 transform -rotate-90 whitespace-nowrap">
              Premium Surf Gear
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-4">
        <Card className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-4 shadow-2xl border-0">
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-xl">🏄‍♂️</span>
              </div>
              <div>
                <h4 className="font-bold text-lg">Get the Ultimate Surf Experience</h4>
                <p className="text-sm text-teal-100">Premium boards and gear from top brands</p>
              </div>
            </div>
            <Button 
              variant="secondary" 
              className="bg-white text-teal-600 hover:bg-teal-50 font-semibold px-6 py-2"
            >
              Shop Now
            </Button>
          </div>
        </Card>
      </div>

      {/* Popup Ad */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="max-w-md w-full bg-white dark:bg-slate-800 p-6 relative animate-in fade-in-0 zoom-in-95 duration-300">
            <Button
              variant="ghost"
              size="sm"
              onClick={closePopup}
              className="absolute top-2 right-2 p-1 hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <X className="w-4 h-4" />
            </Button>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl text-white">📧</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
                Stay Updated
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Get daily surf reports and wave alerts delivered to your inbox
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                />
                <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                  Subscribe
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};