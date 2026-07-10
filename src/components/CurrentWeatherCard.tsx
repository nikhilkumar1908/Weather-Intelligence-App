import { motion } from 'motion/react';
import { Wind, Navigation, Calendar, Thermometer, MapPin } from 'lucide-react';
import { WeatherData } from '../types';
import { getWeatherCondition } from '../services/weatherService';
import WeatherIcon from './WeatherIcon';

interface CurrentWeatherCardProps {
  weather: WeatherData;
}

/**
 * Converts wind direction in degrees to a compass cardinal direction.
 */
function getWindDirectionCardinal(degrees: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const normalizedDegrees = ((degrees % 360) + 360) % 360;
  const index = Math.round(normalizedDegrees / 22.5) % 16;
  return directions[index];
}

/**
 * Formats ISO-8601 time string to a reader-friendly format.
 */
function formatTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) {
      return isoString; // fallback to raw string if parsing fails
    }
    return date.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return isoString;
  }
}

/**
 * Formats date to a friendly format.
 */
function formatDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) {
      return '';
    }
    return date.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function CurrentWeatherCard({ weather }: CurrentWeatherCardProps) {
  const condition = getWeatherCondition(weather.current_weather.weathercode);
  const cardinalWind = getWindDirectionCardinal(weather.current_weather.winddirection);
  const formattedTime = formatTime(weather.current_weather.time);
  const formattedDate = formatDate(weather.current_weather.time);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 80 }}
      className="bg-white rounded-3xl overflow-hidden border border-slate-100/90 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-300"
      id="current-weather-card"
    >
      {/* Dynamic Colored Header Panel depending on current weather condition */}
      <div className={`bg-gradient-to-br ${condition.bgGradient} p-6 md:p-10 text-white relative overflow-hidden`} id="weather-card-banner">
        {/* Modern decorative background circular gradients for visual depth */}
        <div className="absolute right-[-10%] top-[-20%] w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
        <div className="absolute left-[-5%] bottom-[-10%] w-72 h-72 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 z-10 relative">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-white/20 backdrop-blur-md rounded-lg border border-white/20 inline-flex">
                <MapPin size={20} className="text-white shrink-0" />
              </span>
              <h2 className="text-2xl md:text-4xl font-display font-extrabold tracking-tight drop-shadow-sm" id="weather-city-country">
                {weather.city}, {weather.country}
              </h2>
            </div>
            {weather.admin1 && (
              <p className="text-sm md:text-base text-white/90 font-semibold pl-11">{weather.admin1}</p>
            )}
            <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-white/80 pl-11">
              <Calendar size={14} className="opacity-75" />
              <span className="font-semibold">{formattedDate}</span>
              <span className="opacity-40">•</span>
              <span className="bg-black/10 px-2 py-0.5 rounded-md text-[11px] font-mono border border-white/10">Observed at {formattedTime}</span>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-xl px-4 py-2 rounded-2xl text-sm font-bold border border-white/25 self-start sm:self-center shadow-lg shadow-black/5 uppercase tracking-wider">
            {condition.label}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 mt-6 border-t border-white/15 z-10 relative">
          <div className="flex items-center gap-6">
            <div className="bg-white/15 p-5 rounded-3xl backdrop-blur-md border border-white/15 shadow-inner hover:scale-105 transition-transform duration-300">
              <WeatherIcon name={condition.iconName} size={72} className="drop-shadow-lg" />
            </div>
            <div className="space-y-1">
              <div className="flex items-start">
                <span className="text-6xl md:text-7xl font-display font-extrabold tracking-tighter drop-shadow-md" id="weather-temp-value">
                  {Math.round(weather.current_weather.temperature)}
                </span>
                <span className="text-3xl font-bold ml-1 text-white/90">°C</span>
              </div>
              <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-white/80">Current Temperature</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Max / Min temp preview for today */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex flex-col justify-between hover:bg-white/15 transition-all">
              <span className="text-[10px] text-white/70 font-bold uppercase tracking-widest">Today's Range</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-xl md:text-2xl font-extrabold font-mono text-white">
                  {Math.round(weather.daily.temperature_2m_max[0])}°
                </span>
                <span className="text-sm text-white/50">/</span>
                <span className="text-sm md:text-base font-semibold text-white/80 font-mono">
                  {Math.round(weather.daily.temperature_2m_min[0])}°
                </span>
              </div>
            </div>

            {/* Latitude and Longitude info */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex flex-col justify-between hover:bg-white/15 transition-all">
              <span className="text-[10px] text-white/70 font-bold uppercase tracking-widest">Coordinates</span>
              <div className="text-xs font-mono font-semibold mt-2 leading-relaxed text-white/95">
                Lat: {weather.latitude.toFixed(2)}°<br />
                Lon: {weather.longitude.toFixed(2)}°
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Weather Metrics Sub-panel */}
      <div className="p-6 md:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-50/70" id="weather-metrics-panel">
        <div className="bg-white border border-slate-100/95 rounded-2xl p-5 shadow-sm hover:shadow-md flex items-center gap-4 transition-all hover:scale-[1.02] duration-300">
          <div className="p-3.5 bg-gradient-to-tr from-amber-50 to-orange-50 text-orange-500 rounded-xl border border-orange-100/30">
            <Thermometer size={24} />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Condition</span>
            <span className="text-base font-extrabold text-slate-800">{condition.label}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100/95 rounded-2xl p-5 shadow-sm hover:shadow-md flex items-center gap-4 transition-all hover:scale-[1.02] duration-300">
          <div className="p-3.5 bg-gradient-to-tr from-sky-50 to-blue-50 text-sky-600 rounded-xl border border-sky-100/30">
            <Wind size={24} />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Wind Speed</span>
            <span className="text-base font-extrabold text-slate-800 font-mono">{weather.current_weather.windspeed} km/h</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100/95 rounded-2xl p-5 shadow-sm hover:shadow-md flex items-center gap-4 transition-all hover:scale-[1.02] duration-300">
          <div className="p-3.5 bg-gradient-to-tr from-indigo-50 to-purple-50 text-indigo-600 rounded-xl border border-indigo-100/30">
            <Navigation className="rotate-[45deg]" size={24} style={{ transform: `rotate(${weather.current_weather.winddirection}deg)` }} />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Wind Direction</span>
            <span className="text-base font-extrabold text-slate-800 font-mono">
              {weather.current_weather.winddirection}° ({cardinalWind})
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
