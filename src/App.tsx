import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CloudSun, AlertCircle, RefreshCw, Layers } from 'lucide-react';
import { searchCity, fetchWeatherForecast } from './services/weatherService';
import { WeatherData } from './types';

import CitySearch from './components/CitySearch';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import ForecastSection from './components/ForecastSection';
import RecommendationsCard from './components/RecommendationsCard';
import WeatherSkeleton from './components/WeatherSkeleton';

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSearched, setLastSearched] = useState('New Delhi');

  // Trigger default city search on mount
  useEffect(() => {
    handleSearch('New Delhi');
  }, []);

  const handleSearch = async (city: string) => {
    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Step 1: Geocoding lookup
      const geocodeResult = await searchCity(city);
      
      // Step 2: Forecast query
      const forecastData = await fetchWeatherForecast(geocodeResult);
      
      setWeatherData(forecastData);
      setLastSearched(city);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred while fetching weather data.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    handleSearch(lastSearched);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans relative overflow-hidden" id="app-root">
      {/* Premium Ambient Background Blobs for Visual Aesthetics */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-br from-blue-300/10 to-indigo-300/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-indigo-200/10 to-purple-200/10 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[20%] w-[450px] h-[450px] bg-gradient-to-br from-sky-200/10 to-teal-200/10 rounded-full blur-[110px] pointer-events-none"></div>

      {/* Premium Header with Gloss glass-panel style */}
      <header className="sticky top-0 z-40 bg-white/75 backdrop-blur-xl border-b border-slate-100 shadow-sm" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5 group">
            <div className="bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 p-2.5 rounded-2xl text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-all duration-300">
              <CloudSun size={24} className="animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-display font-black tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Weather Intelligence App
              </h1>
              <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Automated Predictive Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100/80 rounded-full border border-slate-200/40 text-xs font-extrabold text-slate-500 uppercase tracking-widest shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>System Live</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Section */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8 relative z-10" id="app-main">
        {/* Search Input Widget */}
        <div className="max-w-3xl mx-auto">
          <CitySearch onSearch={handleSearch} isLoading={isLoading} initialValue={lastSearched} />
        </div>

        {/* Dynamic Display Board */}
        <div className="max-w-5xl mx-auto" id="dashboard-display-board">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading-skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <WeatherSkeleton />
              </motion.div>
            ) : error ? (
              <motion.div
                key="error-alert"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-red-50/50 border border-red-100 rounded-3xl p-8 md:p-12 text-center max-w-xl mx-auto space-y-6 shadow-sm"
                id="error-display-card"
              >
                <div className="inline-flex p-4 bg-red-100/60 text-red-600 rounded-2xl mx-auto">
                  <AlertCircle size={36} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold text-red-950">
                    Query Resolution Failed
                  </h3>
                  <p className="text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
                    {error}
                  </p>
                </div>
                <div>
                  <button
                    onClick={handleRetry}
                    className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-600 text-slate-600 font-bold px-6 py-3 rounded-2xl shadow-sm transition-all text-sm cursor-pointer"
                    id="retry-search-btn"
                  >
                    <RefreshCw size={16} />
                    <span>Try Again</span>
                  </button>
                </div>
              </motion.div>
            ) : weatherData ? (
              <motion.div
                key="weather-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* 1. Current Weather Metrics Card */}
                <CurrentWeatherCard weather={weatherData} />

                {/* 2. Intelligent Planning Recommendations */}
                <RecommendationsCard
                  temperature={weatherData.current_weather.temperature}
                  weatherCode={weatherData.current_weather.weathercode}
                  windSpeed={weatherData.current_weather.windspeed}
                />

                {/* 3. 7-Day Forecast Staggered Grid */}
                <ForecastSection daily={weatherData.daily} />
              </motion.div>
            ) : (
              <div className="text-center text-slate-400 py-12" id="empty-state">
                Please search for a city to get weather details.
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Elegant Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs md:text-sm text-slate-400 font-medium relative z-10" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Weather Intelligence App. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Powered by</span>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-bold"
            >
              Open-Meteo API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
