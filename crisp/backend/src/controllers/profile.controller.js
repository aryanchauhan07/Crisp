/**
 * Profile Controller
 * Handles user profile and settings
 */

import User from '../models/User.js';
import { logger } from '../utils/logger.js';
import { calculateCompleteTDEE } from '../services/tdee.service.js';

// @desc    Get user profile
// @route   GET /api/profile
// @access  Private
export const getProfile = async (req, res) => {
  res.json({ user: req.user });
};

// @desc    Update user profile
// @route   PUT /api/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const allowedUpdates = ['name', 'goals', 'preferences'];
    const updates = {};

    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    );

    res.json({ user });
  } catch (error) {
    logger.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

// @desc    Update fitness goals
// @route   PUT /api/profile/goals
// @access  Private
export const updateGoals = async (req, res) => {
  try {
    const { dailyCalories, dailyProtein, dailyCarbs, dailyFat } = req.body;

    req.user.goals = {
      dailyCalories: dailyCalories || req.user.goals.dailyCalories,
      dailyProtein: dailyProtein || req.user.goals.dailyProtein,
      dailyCarbs: dailyCarbs || req.user.goals.dailyCarbs,
      dailyFat: dailyFat || req.user.goals.dailyFat,
    };

    await req.user.save();

    res.json({ user: req.user });
  } catch (error) {
    logger.error('Update goals error:', error);
    res.status(500).json({ error: 'Failed to update goals' });
  }
};

// @desc    Calculate and save TDEE
// @route   POST /api/profile/calculate-tdee
// @access  Private
export const calculateUserTDEE = async (req, res) => {
  try {
    const { weight, height, age, gender, activityLevel, goal } = req.body;

    if (!weight || !height || !age || !gender) {
      return res.status(400).json({ error: 'Weight, height, age, and gender are required' });
    }

    const profile = { weight, height, age, gender, activityLevel, goal };
    const tdeeData = calculateCompleteTDEE(profile);

    // Update user profile
    req.user.profile = {
      weight,
      height,
      age,
      gender,
      activityLevel: activityLevel || 'moderate',
      goal: goal || 'maintenance',
      bmr: tdeeData.bmr,
      tdee: tdeeData.tdee,
    };

    // Update goals based on TDEE
    req.user.goals = {
      dailyCalories: tdeeData.dailyCalories,
      dailyProtein: tdeeData.dailyProtein,
      dailyCarbs: tdeeData.dailyCarbs,
      dailyFat: tdeeData.dailyFat,
    };

    await req.user.save();

    // Return data in the format expected by frontend
    res.json({
      bmr: tdeeData.bmr,
      tdee: tdeeData.tdee,
      recommendedMacros: {
        dailyCalories: tdeeData.dailyCalories,
        dailyProtein: tdeeData.dailyProtein,
        dailyCarbs: tdeeData.dailyCarbs,
        dailyFat: tdeeData.dailyFat,
      },
      activityLevel: tdeeData.activityLevel,
      goal: tdeeData.goal,
    });
  } catch (error) {
    logger.error('Calculate TDEE error:', error);
    res.status(500).json({ error: 'Failed to calculate TDEE' });
  }
};
