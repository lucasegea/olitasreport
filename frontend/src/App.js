import React, { useState, useEffect } from "react";
import "./App.css";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { LiveCameras } from "./components/LiveCameras";
import { WeatherForecast } from "./components/WeatherForecast";
import { SponsorsCarousel } from "./components/SponsorsCarousel";
import { AdvertisingBanners } from "./components/AdvertisingBanners";
import { ContactNewsletter } from "./components/ContactNewsletter";
import { Footer } from "./components/Footer";
import { Ticker } from "./components/Ticker";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`App min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <Ticker />
      <HeroSection />
      <LiveCameras />
      <WeatherForecast />
      <SponsorsCarousel />
      <ContactNewsletter />
      <Footer />
      <AdvertisingBanners />
    </div>
  );
}

export default App;
