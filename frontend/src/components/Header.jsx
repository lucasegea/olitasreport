import React from 'react';
import { Button } from './ui/button';
import { Moon, Sun, Menu } from 'lucide-react';

export const Header = ({ isDarkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/90 dark:bg-slate-900/90 border-b border-slate-200/50 dark:border-slate-700/50 transition-all duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SC</span>
            </div>
            <span className="font-bold text-xl text-slate-800 dark:text-white">SurfCam</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#cameras" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 font-medium">
              Cameras
            </a>
            <a href="#forecast" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 font-medium">
              Forecast
            </a>
            <a href="#partners" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 font-medium">
              Partners
            </a>
            <a href="#contact" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 font-medium">
              Contact
            </a>
          </nav>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="p-2 hover:bg-teal-100 dark:hover:bg-teal-900/30 transition-colors duration-200"
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              ) : (
                <Moon className="h-4 w-4 text-teal-600" />
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-2 hover:bg-teal-100 dark:hover:bg-teal-900/30"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200/50 dark:border-slate-700/50">
            <nav className="flex flex-col space-y-3">
              <a href="#cameras" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 font-medium px-2 py-1">
                Cameras
              </a>
              <a href="#forecast" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 font-medium px-2 py-1">
                Forecast
              </a>
              <a href="#partners" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 font-medium px-2 py-1">
                Partners
              </a>
              <a href="#contact" className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 font-medium px-2 py-1">
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};