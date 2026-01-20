/**
 * TDEE Calculator Service
 * Calculates BMR and TDEE based on user profile
 */

import { logger } from '../utils/logger.js';

/**
 * Calculate Basal Metabolic Rate using Mifflin-St Jeor Equation
 * @param {Number} weight - in kg
 * @param {Number} height - in cm
 * @param {Number} age - in years
 * @param {String} gender - 'male', 'female', 'other'
 * @returns {Number} BMR in calories
 */
export const calculateBMR = (weight, height, age, gender) => {
  if (!weight || !height || !age) {
    throw new Error('Weight, height, and age are required');
  }

  let bmr;

  if (gender === 'male') {
    // Men: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5
    bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
  } else if (gender === 'female') {
    // Women: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161
    bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
  } else {
    // For 'other', use average of male and female formulas
    const maleBMR = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    const femaleBMR = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    bmr = (maleBMR + femaleBMR) / 2;
  }

  return Math.round(bmr);
};

/**
 * Activity level multipliers
 */
const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,        // Little or no exercise
  light: 1.375,          // Light exercise 1-3 days/week
  moderate: 1.55,        // Moderate exercise 3-5 days/week
  active: 1.725,         // Hard exercise 6-7 days/week
  very_active: 1.9,      // Very hard exercise & physical job
};

/**
 * Calculate Total Daily Energy Expenditure
 * @param {Number} bmr - Basal Metabolic Rate
 * @param {String} activityLevel - Activity level
 * @returns {Number} TDEE in calories
 */
export const calculateTDEE = (bmr, activityLevel) => {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || 1.55;
  return Math.round(bmr * multiplier);
};

/**
 * Calculate recommended calorie intake based on goal
 * @param {Number} tdee - Total Daily Energy Expenditure
 * @param {String} goal - 'fat_loss', 'muscle_gain', 'maintenance'
 * @returns {Object} Recommended macros
 */
export const calculateMacrosByGoal = (tdee, goal, weight) => {
  let calories;
  let proteinGrams;
  let fatGrams;
  let carbGrams;

  switch (goal) {
    case 'fat_loss':
      // 15-20% calorie deficit
      calories = Math.round(tdee * 0.85);
      // High protein: 2.2g per kg bodyweight
      proteinGrams = Math.round(weight * 2.2);
      // Moderate fat: 25% of calories
      fatGrams = Math.round((calories * 0.25) / 9);
      // Remaining from carbs
      carbGrams = Math.round((calories - (proteinGrams * 4) - (fatGrams * 9)) / 4);
      break;

    case 'muscle_gain':
      // 10-15% calorie surplus
      calories = Math.round(tdee * 1.15);
      // High protein: 2g per kg bodyweight
      proteinGrams = Math.round(weight * 2);
      // Moderate fat: 25% of calories
      fatGrams = Math.round((calories * 0.25) / 9);
      // High carbs for energy
      carbGrams = Math.round((calories - (proteinGrams * 4) - (fatGrams * 9)) / 4);
      break;

    case 'maintenance':
    default:
      calories = tdee;
      // Moderate protein: 1.6g per kg bodyweight
      proteinGrams = Math.round(weight * 1.6);
      // Moderate fat: 25% of calories
      fatGrams = Math.round((calories * 0.25) / 9);
      // Balanced carbs
      carbGrams = Math.round((calories - (proteinGrams * 4) - (fatGrams * 9)) / 4);
      break;
  }

  return {
    dailyCalories: Math.max(calories, 1200), // Minimum 1200 calories
    dailyProtein: proteinGrams,
    dailyCarbs: Math.max(carbGrams, 50), // Minimum 50g carbs
    dailyFat: Math.max(fatGrams, 30), // Minimum 30g fat
  };
};

/**
 * Complete TDEE calculation with recommendations
 * @param {Object} profile - User profile data
 * @returns {Object} Complete TDEE breakdown
 */
export const calculateCompleteTDEE = (profile) => {
  try {
    const { weight, height, age, gender, activityLevel, goal } = profile;

    const bmr = calculateBMR(weight, height, age, gender);
    const tdee = calculateTDEE(bmr, activityLevel);
    const macros = calculateMacrosByGoal(tdee, goal, weight);

    return {
      bmr,
      tdee,
      ...macros,
      breakdown: {
        proteinCalories: macros.dailyProtein * 4,
        carbCalories: macros.dailyCarbs * 4,
        fatCalories: macros.dailyFat * 9,
      },
      activityLevel,
      goal,
    };
  } catch (error) {
    logger.error('TDEE calculation error:', error);
    throw error;
  }
};
