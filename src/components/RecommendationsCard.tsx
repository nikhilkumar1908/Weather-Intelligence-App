import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, CloudLightning, Sun, Wind, Umbrella, AlertTriangle, HelpCircle } from 'lucide-react';
import { generateWeatherRecommendations } from '../services/weatherService';

interface RecommendationsCardProps {
  temperature: number;
  weatherCode: number;
  windSpeed: number;
}

/**
 * Returns a fitting icon for specific weather recommendations.
 */
function getRecommendationIcon(text: string) {
  const lowercase = text.toLowerCase();
  if (lowercase.includes('umbrella') || lowercase.includes('rain') || lowercase.includes('waterproof')) {
    return <Umbrella className="text-blue-500" size={20} />;
  }
  if (lowercase.includes('sun') || lowercase.includes('uv') || lowercase.includes('park') || lowercase.includes('picnic')) {
    return <Sun className="text-amber-500" size={20} />;
  }
  if (lowercase.includes('wind') || lowercase.includes('cycl')) {
    return <Wind className="text-sky-500" size={20} />;
  }
  if (lowercase.includes('thunderstorm') || lowercase.includes('indoor') || lowercase.includes('unplug')) {
    return <CloudLightning className="text-purple-500" size={20} />;
  }
  if (lowercase.includes('cold') || lowercase.includes('bundle') || lowercase.includes('thermal')) {
    return <AlertTriangle className="text-blue-400" size={20} />;
  }
  if (lowercase.includes('hydrat') || lowercase.includes('outdoor')) {
    return <AlertTriangle className="text-orange-500" size={20} />;
  }
  return <CheckCircle2 className="text-emerald-500" size={20} />;
}

export default function RecommendationsCard({ temperature, weatherCode, windSpeed }: RecommendationsCardProps) {
  const recommendations = generateWeatherRecommendations(temperature, weatherCode, windSpeed);

  // Return specific color schemes depending on the tip content
  const getTipAccentClass = (text: string) => {
    const lowercase = text.toLowerCase();
    if (lowercase.includes('umbrella') || lowercase.includes('rain') || lowercase.includes('waterproof')) {
      return 'border-l-4 border-l-blue-500 bg-blue-50/25 hover:bg-blue-50/50';
    }
    if (lowercase.includes('sun') || lowercase.includes('uv') || lowercase.includes('park') || lowercase.includes('picnic')) {
      return 'border-l-4 border-l-amber-500 bg-amber-50/25 hover:bg-amber-50/50';
    }
    if (lowercase.includes('wind') || lowercase.includes('cycl')) {
      return 'border-l-4 border-l-sky-500 bg-sky-50/25 hover:bg-sky-50/50';
    }
    if (lowercase.includes('thunderstorm') || lowercase.includes('indoor') || lowercase.includes('unplug')) {
      return 'border-l-4 border-l-purple-500 bg-purple-50/25 hover:bg-purple-50/50';
    }
    if (lowercase.includes('cold') || lowercase.includes('bundle') || lowercase.includes('thermal')) {
      return 'border-l-4 border-l-cyan-500 bg-cyan-50/25 hover:bg-cyan-50/50';
    }
    if (lowercase.includes('hydrat') || lowercase.includes('outdoor')) {
      return 'border-l-4 border-l-orange-500 bg-orange-50/25 hover:bg-orange-50/50';
    }
    return 'border-l-4 border-l-emerald-500 bg-emerald-50/25 hover:bg-emerald-50/50';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100/90 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-300"
      id="recommendations-card"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-tr from-blue-500 via-indigo-500 to-violet-500 rounded-2xl text-white shadow-md shadow-indigo-100">
          <Sparkles size={20} className="animate-pulse" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-display font-extrabold text-slate-800">
            Smart Lifestyle Planning
          </h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">Automated meteorological alerts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="recommendations-list">
        {recommendations.map((recommendation, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className={`flex items-start gap-3.5 border border-slate-100/80 p-5 rounded-2xl transition-all duration-300 hover:scale-[1.01] ${getTipAccentClass(recommendation)}`}
            id={`rec-item-${index}`}
          >
            <div className="bg-white p-2.5 rounded-xl border border-slate-100/90 shadow-sm shrink-0 mt-0.5">
              {getRecommendationIcon(recommendation)}
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Meteorological Guideline #{index + 1}
              </span>
              <p className="text-sm md:text-base text-slate-700 leading-relaxed font-semibold">
                {recommendation}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
