import { CityGeocode, WeatherData } from '../types';

/**
 * Custom fetch helper with a timeout of 10 seconds (10000ms) to satisfy timeout requirements.
 */
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 10000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    return response;
  } catch (error: any) {
    clearTimeout(id);
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please check your internet connection and try again.');
    }
    throw error;
  }
}

/**
 * Searches for a city by name using the Open-Meteo Geocoding API.
 * @param cityName The name of the city to search for.
 */
export async function searchCity(cityName: string): Promise<CityGeocode> {
  if (!cityName.trim()) {
    throw new Error('Please enter a city name.');
  }

  const encodedCity = encodeURIComponent(cityName.trim());
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedCity}&count=5`;

  try {
    const response = await fetchWithTimeout(url);
    if (!response.ok) {
      throw new Error('Failed to retrieve city data from geocoding server.');
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      throw new Error('City not found. Please enter a valid city.');
    }

    // Return the first match (most relevant match)
    return data.results[0] as CityGeocode;
  } catch (error: any) {
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error. Please check your connection.');
    }
    throw error;
  }
}

/**
 * Fetches the weather forecast data based on latitude and longitude.
 * @param geocode The geocode object containing latitude, longitude, city name, and country.
 */
export async function fetchWeatherForecast(geocode: CityGeocode): Promise<WeatherData> {
  const { latitude, longitude, name, country, admin1 } = geocode;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;

  try {
    const response = await fetchWithTimeout(url);
    if (!response.ok) {
      throw new Error('Failed to fetch weather forecast data from the server.');
    }

    const data = await response.json();
    if (!data.current_weather || !data.daily) {
      throw new Error('Invalid or incomplete weather data received.');
    }

    return {
      city: name,
      country,
      admin1,
      latitude,
      longitude,
      current_weather: data.current_weather,
      daily: data.daily,
      timezone: data.timezone || 'auto',
    };
  } catch (error: any) {
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error. Please check your connection.');
    }
    throw error;
  }
}

/**
 * Maps Open-Meteo weather codes to clean, displayable weather descriptions,
 * icons, and background styling gradients.
 * @param code Open-Meteo weather code
 */
export function getWeatherCondition(code: number): {
  label: string;
  iconName: 'sunny' | 'partly-cloudy' | 'cloudy' | 'rain' | 'snow' | 'thunderstorm' | 'fog';
  bgGradient: string;
  textCol: string;
} {
  // Mapping based on official WMO weather interpretation codes
  switch (code) {
    case 0:
      return {
        label: 'Clear Sky',
        iconName: 'sunny',
        bgGradient: 'from-amber-400 to-orange-500',
        textCol: 'text-amber-500',
      };
    case 1:
    case 2:
      return {
        label: 'Mainly Clear',
        iconName: 'partly-cloudy',
        bgGradient: 'from-sky-400 to-blue-500',
        textCol: 'text-sky-500',
      };
    case 3:
      return {
        label: 'Overcast',
        iconName: 'cloudy',
        bgGradient: 'from-slate-400 to-slate-500',
        textCol: 'text-slate-500',
      };
    case 45:
    case 48:
      return {
        label: 'Foggy',
        iconName: 'fog',
        bgGradient: 'from-zinc-400 to-zinc-600',
        textCol: 'text-zinc-500',
      };
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return {
        label: 'Drizzle',
        iconName: 'rain',
        bgGradient: 'from-cyan-400 to-blue-600',
        textCol: 'text-cyan-500',
      };
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
      return {
        label: 'Rainy',
        iconName: 'rain',
        bgGradient: 'from-blue-400 to-indigo-600',
        textCol: 'text-blue-500',
      };
    case 71:
    case 73:
    case 75:
    case 77:
      return {
        label: 'Snowy',
        iconName: 'snow',
        bgGradient: 'from-teal-200 to-blue-400',
        textCol: 'text-teal-500',
      };
    case 80:
    case 81:
    case 82:
      return {
        label: 'Rain Showers',
        iconName: 'rain',
        bgGradient: 'from-blue-500 to-indigo-700',
        textCol: 'text-blue-600',
      };
    case 85:
    case 86:
      return {
        label: 'Snow Showers',
        iconName: 'snow',
        bgGradient: 'from-indigo-200 to-blue-500',
        textCol: 'text-indigo-400',
      };
    case 95:
    case 96:
    case 99:
      return {
        label: 'Thunderstorm',
        iconName: 'thunderstorm',
        bgGradient: 'from-purple-600 to-slate-900',
        textCol: 'text-purple-600',
      };
    default:
      return {
        label: 'Unknown Weather',
        iconName: 'partly-cloudy',
        bgGradient: 'from-blue-400 to-indigo-500',
        textCol: 'text-blue-500',
      };
  }
}

/**
 * Generates automated lifestyle and intelligence recommendations based on weather conditions.
 */
export function generateWeatherRecommendations(
  temp: number,
  weatherCode: number,
  windSpeed: number
): string[] {
  const recommendations: string[] = [];
  const condition = getWeatherCondition(weatherCode);

  // Temperature based recommendations
  if (temp >= 35) {
    recommendations.push('Stay hydrated and avoid outdoor activities during peak afternoon hours.');
  } else if (temp <= 5) {
    recommendations.push('It is very cold outside. Bundle up in layers and wear warm thermal clothing.');
  } else if (temp >= 18 && temp <= 27 && condition.iconName === 'sunny') {
    recommendations.push('Great weather for outdoor activities! Perfect time for a walk or park picnic.');
  }

  // Condition based recommendations
  if (condition.iconName === 'rain') {
    recommendations.push('Rain is expected. Carry an umbrella or wear a waterproof jacket.');
  } else if (condition.iconName === 'snow') {
    recommendations.push('Snowy conditions ahead. Wear shoes with good grip and allow extra travel time.');
  } else if (condition.iconName === 'thunderstorm') {
    recommendations.push('Thunderstorms in the area. Stay indoors and unplug sensitive electronic devices.');
  } else if (condition.iconName === 'fog') {
    recommendations.push('Low visibility due to fog. Use low-beam headlights and drive with extra caution.');
  } else if (condition.iconName === 'sunny') {
    recommendations.push('The UV levels might be high. Apply sunscreen and wear sunglasses.');
  }

  // Wind speed based recommendations (Open-Meteo default is km/h)
  if (windSpeed >= 25) {
    recommendations.push('Strong winds detected. Be cautious while driving, cycling, or holding light objects.');
  }

  // Default cozy suggestion if list is sparse
  if (recommendations.length < 2) {
    recommendations.push('An excellent day to plan your activities ahead and stay updated on local alerts.');
    recommendations.push('Ensure your devices are charged and review your travel route before heading out.');
  }

  return recommendations;
}
