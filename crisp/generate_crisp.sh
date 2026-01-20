
# Create utility files
cat > backend/src/utils/logger.js << 'EOF'
/**
 * Logger Utility
 * Centralized logging for the application
 */

const LOG_LEVELS = {
  ERROR: 'ERROR',
  WARN: 'WARN',
  INFO: 'INFO',
  DEBUG: 'DEBUG',
};

const formatMessage = (level, ...args) => {
  const timestamp = new Date().toISOString();
  const message = args.map(arg => 
    typeof arg === 'object' ? JSON.stringify(arg) : arg
  ).join(' ');
  
  return `[${timestamp}] [${level}] ${message}`;
};

export const logger = {
  error: (...args) => console.error(formatMessage(LOG_LEVELS.ERROR, ...args)),
  warn: (...args) => console.warn(formatMessage(LOG_LEVELS.WARN, ...args)),
  info: (...args) => console.log(formatMessage(LOG_LEVELS.INFO, ...args)),
  debug: (...args) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(formatMessage(LOG_LEVELS.DEBUG, ...args));
    }
  },
};
EOF

cat > backend/src/utils/seed.js << 'EOF'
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
EOF

echo "✅ Utilities created"

# Create nutrition database
cat > backend/src/data/nutrition-database.json << 'EOF'
{
  "foods": [
    { "name": "banana", "calories": 105, "protein": 1.3, "carbs": 27, "fat": 0.4, "serving": "1 medium" },
    { "name": "apple", "calories": 95, "protein": 0.5, "carbs": 25, "fat": 0.3, "serving": "1 medium" },
    { "name": "chicken breast", "calories": 165, "protein": 31, "carbs": 0, "fat": 3.6, "serving": "100g" },
    { "name": "brown rice", "calories": 112, "protein": 2.3, "carbs": 24, "fat": 0.9, "serving": "100g cooked" },
    { "name": "broccoli", "calories": 55, "protein": 3.7, "carbs": 11, "fat": 0.6, "serving": "1 cup" },
    { "name": "egg", "calories": 72, "protein": 6.3, "carbs": 0.4, "fat": 4.8, "serving": "1 large" },
    { "name": "salmon", "calories": 206, "protein": 22, "carbs": 0, "fat": 13, "serving": "100g" },
    { "name": "oatmeal", "calories": 154, "protein": 6, "carbs": 27, "fat": 3, "serving": "1 cup cooked" },
    { "name": "almonds", "calories": 164, "protein": 6, "carbs": 6, "fat": 14, "serving": "28g (23 almonds)" },
    { "name": "sweet potato", "calories": 86, "protein": 1.6, "carbs": 20, "fat": 0.1, "serving": "100g" },
    { "name": "greek yogurt", "calories": 100, "protein": 17, "carbs": 6, "fat": 0.7, "serving": "170g" },
    { "name": "avocado", "calories": 240, "protein": 3, "carbs": 13, "fat": 22, "serving": "1 medium" },
    { "name": "spinach", "calories": 7, "protein": 0.9, "carbs": 1.1, "fat": 0.1, "serving": "1 cup raw" },
    { "name": "quinoa", "calories": 120, "protein": 4.4, "carbs": 21, "fat": 1.9, "serving": "100g cooked" },
    { "name": "tuna", "calories": 132, "protein": 28, "carbs": 0, "fat": 1.3, "serving": "100g" },
    { "name": "milk", "calories": 149, "protein": 8, "carbs": 12, "fat": 8, "serving": "1 cup" },
    { "name": "peanut butter", "calories": 188, "protein": 8, "carbs": 7, "fat": 16, "serving": "2 tbsp" },
    { "name": "whole wheat bread", "calories": 69, "protein": 3.6, "carbs": 12, "fat": 0.9, "serving": "1 slice" },
    { "name": "orange", "calories": 62, "protein": 1.2, "carbs": 15, "fat": 0.2, "serving": "1 medium" },
    { "name": "blueberries", "calories": 84, "protein": 1.1, "carbs": 21, "fat": 0.5, "serving": "1 cup" }
  ]
}
EOF

echo "✅ Nutrition database created"

