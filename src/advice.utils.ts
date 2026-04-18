import { WeatherAdvice } from "./types/weather.types";

export class AdviceUtils {
  static generateAdvice(
    temp: number,
    humidity: number,
    description: string,
    rainChance: number = 0
  ): WeatherAdvice {
    // 1. Rain Check
    if (rainChance > 70 || description.toLowerCase().includes('rain') || description.toLowerCase().includes('shower')) {
      return {
        type: 'warning',
        message: 'Mvura irakuja. Usimaze kumira imiti y\'ubuhinzi cyangwa gukora mu mahunda kuko mvura izabirinda kumera neza.',
        englishMessage: 'Rain is expected. Do not spray pesticides or weed today, as rain will wash them away.'
      };
    }

    // 2. High Humidity Check (Fungal disease risk)
    if (humidity > 85) {
      return {
        type: 'warning',
        message: 'Ubushuhe buri hejuru cyane. Buzanye indwara z\'inyamaswa (fungi). Subiramo gutegura imiti.',
        englishMessage: 'Humidity is very high. This favors fungal diseases. Prepare preventive fungicides.'
      };
    }

    // 3. Hot Weather Check
    if (temp > 30) {
      return {
        type: 'info',
        message: 'Imvura iri hejuru cyane. Menya amazi ku bihingwa byawe mu gitondo cyangwa nimugoroba.',
        englishMessage: 'It is very hot. Water your crops in the morning or evening to prevent evaporation.'
      };
    }

    // 4. Ideal Weather
    if (temp > 18 && temp < 28 && humidity < 70 && rainChance < 20) {
      return {
        type: 'success',
        message: 'Umunsi mwiza wo gukora mu mirima. Igihingwa kigenda neza.',
        englishMessage: 'Perfect weather for fieldwork. Conditions are ideal for farming activities.'
      };
    }

    // Default Advice
    return {
      type: 'info',
      message: 'Imvura yongera gutungurana. Genda ukora ibikorwa bya buri munsi.',
      englishMessage: 'Weather is changing normally. Proceed with routine farming activities.'
    };
  }
}