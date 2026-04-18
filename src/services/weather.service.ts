import axios from 'axios';
import { WEATHER_CONFIG, validateConfig } from '../config/weather.config';
import { OpenWeatherCurrentResponse, OpenWeatherForecastResponse } from '../types/weather.types';

export class WeatherService {
  private static axiosClient = axios.create({
    baseURL: WEATHER_CONFIG.BASE_URL,
  });

  static async getCurrentWeather(lat: number, lon: number): Promise<OpenWeatherCurrentResponse> {
    validateConfig();

    try {
      const response = await this.axiosClient.get<OpenWeatherCurrentResponse>('/weather', {
        params: {
          lat,
          lon,
          appid: WEATHER_CONFIG.API_KEY,
          units: WEATHER_CONFIG.UNITS,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Weather API Error:', error);
      throw new Error('Failed to fetch current weather data');
    }
  }

  static async getForecast(lat: number, lon: number): Promise<OpenWeatherForecastResponse> {
    validateConfig();

    try {
      const response = await this.axiosClient.get<OpenWeatherForecastResponse>('/forecast', {
        params: {
          lat,
          lon,
          appid: WEATHER_CONFIG.API_KEY,
          units: WEATHER_CONFIG.UNITS,
          // OpenWeather returns 3-hour intervals, we can take the list
        },
      });
      return response.data;
    } catch (error) {
      console.error('Weather API Error:', error);
      throw new Error('Failed to fetch forecast data');
    }
  }
}