
export interface OpenWeatherMain {
  temp: number;
  feels_like: number;
  humidity: number;
}

export interface OpenWeatherCondition {
  main: string; 
  description: string;
}

export interface OpenWeatherWind {
  speed: number;
}

export interface OpenWeatherCurrentResponse {
  weather: OpenWeatherCondition[];
  main: OpenWeatherMain;
  wind: OpenWeatherWind;
}

export interface OpenWeatherList {
  dt: number;
  dt_txt: string;
  main: OpenWeatherMain;
  weather: OpenWeatherCondition[];
}

export interface OpenWeatherForecastResponse {
  list: OpenWeatherList[];
}


export interface WeatherAdvice {
  type: 'warning' | 'success' | 'info';
  message: string; 
  englishMessage: string;
}

export interface CurrentWeatherResponse {
  district: string;
  temp: number;
  description: string;
  humidity: number;
  windSpeed: number;
  advice: WeatherAdvice;
}

export interface ForecastDay {
  date: string;
  temp: number;
  description: string;
}

export interface ForecastResponse {
  district: string;
  forecast: ForecastDay[];
}