/**
 * Nutrition Service
 * Handles macro calculations and nutrition database lookups
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { logger } from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load nutrition database
let nutritionDB;
try {
  const dbPath = path.join(__dirname, '../data/nutrition-database.json');
  const dbData = fs.readFileSync(dbPath, 'utf-8');
  nutritionDB = JSON.parse(dbData);
} catch (error) {
  logger.error('Failed to load nutrition database:', error);
  nutritionDB = { foods: [] };
}

/**
 * Search for food in nutrition database
 */
export const searchFood = (foodName) => {
  const query = foodName.toLowerCase().trim();
  
  const food = nutritionDB.foods.find(f => 
    f.name.toLowerCase() === query ||
    f.name.toLowerCase().includes(query) ||
    query.includes(f.name.toLowerCase())
  );

  return food || null;
};

/**
 * Calculate macros from food description
 * TODO: Integrate with USDA FoodData Central API for comprehensive food data
 * API: https://fdc.nal.usda.gov/api-guide.html
 */
export const calculateMacros = async (foodDescription) => {
  try {
    const words = foodDescription.toLowerCase().split(/\s+/);
    const foundFoods = [];

    for (const word of words) {
      const food = searchFood(word);
      if (food) {
        foundFoods.push({
          name: food.name,
          quantity: food.serving,
          calories: food.calories,
          protein: food.protein,
          carbs: food.carbs,
          fat: food.fat,
        });
      }
    }

    // If no foods found, return empty result
    if (foundFoods.length === 0) {
      return {
        foods: [],
        macros: { calories: 0, protein: 0, carbs: 0, fat: 0 },
      };
    }

    // Calculate totals
    const macros = foundFoods.reduce(
      (acc, food) => ({
        calories: acc.calories + food.calories,
        protein: acc.protein + food.protein,
        carbs: acc.carbs + food.carbs,
        fat: acc.fat + food.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    return {
      foods: foundFoods,
      macros,
    };
  } catch (error) {
    logger.error('Calculate macros error:', error);
    
    return {
      foods: [],
      macros: { calories: 0, protein: 0, carbs: 0, fat: 0 },
    };
  }
};

/**
 * Get all foods from database
 */
export const getAllFoods = () => {
  return nutritionDB.foods;
};

/**
 * Add custom food to database (runtime only, not persisted)
 * TODO: Implement persistent custom foods in MongoDB
 */
export const addCustomFood = (food) => {
  nutritionDB.foods.push(food);
  return food;
};
