import React from 'react';
import { MapPin, Mail, Phone, Twitter, Instagram, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SC</span>
              </div>
              <span className="font-bold text-xl">SurfCam</span>
            </div>
            <p className="text-slate-400 mb-4 leading-relaxed">
              Experience the ocean through our network of live surf cameras and accurate wave forecasts.
            </p>
            <div className="flex space-x-4">
              <button className="text-slate-400 hover:text-teal-400 transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="text-slate-400 hover:text-teal-400 transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="text-slate-400 hover:text-teal-400 transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#cameras" className="text-slate-400 hover:text-teal-400 transition-colors duration-200">Live Cameras</a></li>
              <li><a href="#forecast" className="text-slate-400 hover:text-teal-400 transition-colors duration-200">Weather Forecast</a></li>
              <li><a href="#partners" className="text-slate-400 hover:text-teal-400 transition-colors duration-200">Partners</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-teal-400 transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          {/* Surf Spots */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Popular Spots</h4>
            <ul className="space-y-2">
              <li><span className="text-slate-400">Malibu Point</span></li>
              <li><span className="text-slate-400">Pipeline</span></li>
              <li><span className="text-slate-400">Bells Beach</span></li>
              <li><span className="text-slate-400">Jeffreys Bay</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center text-slate-400">
                <MapPin className="w-4 h-4 mr-2 text-teal-400" />
                <span className="text-sm">Malibu, California</span>
              </div>
              <div className="flex items-center text-slate-400">
                <Phone className="w-4 h-4 mr-2 text-teal-400" />
                <span className="text-sm">+1 (555) 123-SURF</span>
              </div>
              <div className="flex items-center text-slate-400">
                <Mail className="w-4 h-4 mr-2 text-teal-400" />
                <span className="text-sm">hello@surfcam.live</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2024 SurfCam. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};