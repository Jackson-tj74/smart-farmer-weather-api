import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import { getCurrentWeather, getForecast } from './controllers/weather.controller';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/weather/current', getCurrentWeather);
app.get('/api/weather/forecast', getForecast);

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Smart Farmer Weather API is running' });
});

// Start Server
const startServer = async () => {
  try {
    // Optionally connect to DB
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`🌦️ Weather API running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();