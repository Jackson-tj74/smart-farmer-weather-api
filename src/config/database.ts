import mongoose from 'mongoose';

export const connectDatabase = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/weather-farmer';
    if (!MONGODB_URI.includes('localhost')) {
       await mongoose.connect(MONGODB_URI);
       console.log('✅ Database Connected');
    } else {
       console.log('⚠️  Database connection skipped (Local mode)');
    }
  } catch (error) {
    console.error('Database connection error:', error);
  }
};