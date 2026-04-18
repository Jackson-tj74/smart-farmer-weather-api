export const WEATHER_CONFIG = {
  BASE_URL: process.env.OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5',
  API_KEY: process.env.OPENWEATHER_API_KEY,
  UNITS: 'metric', 
  LANG: 'en', 
};

export const validateConfig = () => {
  if (!WEATHER_CONFIG.API_KEY) {
    throw new Error('Missing OPENWEATHER_API_KEY in .env file');
  }
};