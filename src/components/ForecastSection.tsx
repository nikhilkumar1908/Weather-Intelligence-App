import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';
import { DailyForecast } from '../types';
import { getWeatherCondition } from '../services/weatherService';
import WeatherIcon from './WeatherIcon';

interface ForecastSectionProps {
  daily: DailyForecast;
}

/**
 * Formats an ISO date string to short day name (e.g., "Mon") and short date (e.g., "Jul 10").
 */
function formatForecastDate(dateString: string, index: number): { day: string; date: string } {
  try {
    const dateObj = new Date(dateString);
    if (isNaN(dateObj.getTime())) {
      return { day: `Day ${index + 1}`, date: dateString };
    }

    if (index === 0) {
      return {
        day: 'Today',
        date: dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      };
    }

    return {
      day: dateObj.toLocaleDateString(undefined, { weekday: 'short' }),
      date: dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    };
  } catch {
    return { day: `Day ${index + 1}`, date: dateString };
  }
}

export default function ForecastSection({ daily }: ForecastSectionProps) {
  // We can render up to 7 items from the forecast
  const forecastDays = daily.time.slice(0, 7);

  // Parent container animation variant for staggered children
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <div className="space-y-4" id="forecast-section">
      <div className="flex items-center gap-3 text-slate-800">
        <div className="p-2 bg-blue-100/80 rounded-xl text-blue-600">
          <Calendar size={18} className="shrink-0" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-display font-extrabold text-slate-800">7-Day Meteorological Forecast</h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">High-precision daily intervals</p>
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4"
        id="forecast-cards-grid"
      >
        {forecastDays.map((time, index) => {
          const maxTemp = daily.temperature_2m_max[index];
          const minTemp = daily.temperature_2m_min[index];
          const weatherCode = daily.weathercode[index];
          const condition = getWeatherCondition(weatherCode);
          const { day, date } = formatForecastDate(time, index);

          return (
            <motion.div
              key={time}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.03 }}
              className={`bg-white border ${
                index === 0 
                  ? 'border-blue-200/90 ring-4 ring-blue-500/5 shadow-blue-100/50' 
                  : 'border-slate-100/90'
              } rounded-2xl p-4 flex flex-col items-center justify-between text-center shadow-md hover:shadow-xl hover:shadow-indigo-900/5 transition-all duration-300 relative overflow-hidden`}
              id={`forecast-card-${index}`}
            >
              {index === 0 && (
                <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500"></div>
              )}

              <div className="space-y-1">
                <span className={`block text-sm font-extrabold uppercase tracking-wide ${index === 0 ? 'text-blue-600' : 'text-slate-800'}`}>
                  {day}
                </span>
                <span className="block text-xs text-slate-400 font-bold uppercase tracking-widest">
                  {date}
                </span>
              </div>

              <div className="my-4 bg-slate-50/80 p-3 rounded-2xl border border-slate-100/60 hover:bg-slate-100/50 transition-colors">
                <WeatherIcon name={condition.iconName} size={38} className="drop-shadow-sm" />
              </div>

              <div className="space-y-2 w-full">
                <div className="flex items-baseline justify-center gap-1.5 bg-slate-50/50 py-1 px-2.5 rounded-xl border border-slate-100/60 w-fit mx-auto">
                  <span className="text-base font-extrabold text-slate-800 font-mono">
                    {Math.round(maxTemp)}°
                  </span>
                  <span className="text-xs text-slate-400 font-medium">/</span>
                  <span className="text-xs font-bold text-slate-500 font-mono">
                    {Math.round(minTemp)}°
                  </span>
                </div>
                <div className="bg-slate-50 px-2 py-1 rounded-lg border border-slate-100/60 text-[10px] font-bold text-slate-500 uppercase tracking-widest line-clamp-1">
                  {condition.label}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
