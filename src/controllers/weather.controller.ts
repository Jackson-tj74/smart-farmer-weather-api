import { Request, Response, NextFunction } from 'express';
import { WeatherService } from '../services/weather.service';
import { LocationService } from '../services/location.service';
import { AdviceUtils } from '../advice.utils';
import { CurrentWeatherResponse, ForecastResponse } from '../types/weather.types';

export const getCurrentWeather = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { district } = req.query;

    if (!district || typeof district !== 'string') {
      res.status(400).json({ message: 'District query parameter is required' });
      return;
    }

    // 1. Get Coordinates
    const coords = LocationService.getCoordinates(district);

    // --- Check if coords exists before using it ---
    if (!coords) {
        res.status(404).json({ message: 'District coordinates not found' });
        return;
    }

    // 2. Get Weather Data
    const data = await WeatherService.getCurrentWeather(coords.lat, coords.lon);

    // 3. Generate Advice
    const advice = AdviceUtils.generateAdvice(
      data.main.temp,
      data.main.humidity,
      data.weather[0].description
    );

    // 4. Format Response
    const response: CurrentWeatherResponse = {
      district: district.charAt(0).toUpperCase() + district.slice(1),
      temp: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      advice,
    };

    res.json(response);
  } catch (error: any) {
    if (error.message.includes('coordinates not found')) {
      res.status(404).json({ message: error.message });
    } else {
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
};

export const getForecast = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { district } = req.query;

    if (!district || typeof district !== 'string') {
      res.status(400).json({ message: 'District query parameter is required' });
      return;
    }

    const coords = LocationService.getCoordinates(district);

    // --- FIX 3: Check if coords exists before using it ---
    if (!coords) {
        res.status(404).json({ message: 'District coordinates not found' });
        return;
    }

    const data = await WeatherService.getForecast(coords.lat, coords.lon);

    // OpenWeather returns 3-hour steps (40 items = 5 days). 
    // We need one item per day (noon).
    const dailyForecast = data.list.filter((reading) => {
      return reading.dt_txt.includes('12:00:00');
    });

    const forecast = dailyForecast.slice(0, 5).map((day) => ({
      date: day.dt_txt.split(' ')[0],
      temp: day.main.temp,
      description: day.weather[0].description,
    }));

    const response: ForecastResponse = {
      district: district.charAt(0).toUpperCase() + district.slice(1),
      forecast,
    };

    res.json(response);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};