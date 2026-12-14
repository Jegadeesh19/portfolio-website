import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import { seedInitialPortfolioData } from './seedData.js';

const run = async () => {
  await connectDB();
  await seedInitialPortfolioData();
  console.log('Seed completed.');
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
