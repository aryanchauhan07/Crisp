/**
 * Database Seeding Utility
 * Seeds the database with initial data
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import { logger } from './logger.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    logger.info('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    logger.info('Cleared existing users');

    // Create demo user
    const demoUser = await User.create({
      name: 'Demo User',
      email: 'demo@crisp.ai',
      password: 'Demo123!',
      goals: {
        dailyCalories: 2000,
        dailyProtein: 150,
        dailyCarbs: 200,
        dailyFat: 65,
      },
      preferences: {
        dietaryRestrictions: [],
        allergies: [],
        favoriteIngredients: ['chicken', 'rice', 'broccoli'],
      },
    });

    logger.info('Created demo user:', demoUser.email);

    logger.info('✅ Database seeded successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
