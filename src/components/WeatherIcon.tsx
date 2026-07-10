import { 
  Sun, 
  CloudSun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudFog,
  HelpCircle
} from 'lucide-react';

interface WeatherIconProps {
  name: 'sunny' | 'partly-cloudy' | 'cloudy' | 'rain' | 'snow' | 'thunderstorm' | 'fog';
  className?: string;
  size?: number;
}

export default function WeatherIcon({ name, className = '', size = 24 }: WeatherIconProps) {
  switch (name) {
    case 'sunny':
      return <Sun className={`text-amber-500 animate-spin-slow ${className}`} size={size} id={`icon-sunny-${size}`} />;
    case 'partly-cloudy':
      return <CloudSun className={`text-sky-400 ${className}`} size={size} id={`icon-partly-cloudy-${size}`} />;
    case 'cloudy':
      return <Cloud className={`text-slate-400 ${className}`} size={size} id={`icon-cloudy-${size}`} />;
    case 'rain':
      return <CloudRain className={`text-blue-500 ${className}`} size={size} id={`icon-rain-${size}`} />;
    case 'snow':
      return <CloudSnow className={`text-teal-300 ${className}`} size={size} id={`icon-snow-${size}`} />;
    case 'thunderstorm':
      return <CloudLightning className={`text-purple-500 ${className}`} size={size} id={`icon-thunderstorm-${size}`} />;
    case 'fog':
      return <CloudFog className={`text-slate-400 ${className}`} size={size} id={`icon-fog-${size}`} />;
    default:
      return <HelpCircle className={`text-slate-400 ${className}`} size={size} id={`icon-unknown-${size}`} />;
  }
}
