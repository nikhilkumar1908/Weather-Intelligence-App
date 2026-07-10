export interface CityGeocode {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code?: string;
  admin1?: string; // e.g. state or province
}

export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day?: number;
  time: string;
}

export interface DailyForecast {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
}

export interface WeatherData {
  city: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  current_weather: CurrentWeather;
  daily: DailyForecast;
  timezone: string;
}

export interface WeatherConditionInfo {
  label: string;
  iconName: 'sunny' | 'partly-cloudy' | 'cloudy' | 'rain' | 'snow' | 'thunderstorm' | 'fog';
  bgGradient: string; // Tailwind gradient for backgrounds (e.g., from-blue-400 to-indigo-500)
}
