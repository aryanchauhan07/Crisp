/**
 * Meals Controller
 * CRUD operations for user meals
 */

import Meal from '../models/Meal.js';
import { logger } from '../utils/logger.js';

// @desc    Get all user meals
// @route   GET /api/meals
// @access  Private
export const getMeals = async (req, res) => {
  try {
    const { favorite, limit = 20, skip = 0 } = req.query;
    
    const query = { userId: req.user._id };
    if (favorite) query.favorite = true;

    const meals = await Meal.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Meal.countDocuments(query);

    res.json({ meals, total });
  } catch (error) {
    logger.error('Get meals error:', error);
    res.status(500).json({ error: 'Failed to get meals' });
  }
};

// @desc    Get single meal
// @route   GET /api/meals/:id
// @access  Private
export const getMeal = async (req, res) => {
  try {
    const meal = await Meal.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }

    res.json({ meal });
  } catch (error) {
    logger.error('Get meal error:', error);
    res.status(500).json({ error: 'Failed to get meal' });
  }
};

// @desc    Create meal
// @route   POST /api/meals
// @access  Private
export const createMeal = async (req, res) => {
  try {
    const meal = await Meal.create({
      ...req.body,
      userId: req.user._id,
    });

    res.status(201).json({ meal });
  } catch (error) {
    logger.error('Create meal error:', error);
    res.status(500).json({ error: 'Failed to create meal' });
  }
};

// @desc    Update meal
// @route   PUT /api/meals/:id
// @access  Private
export const updateMeal = async (req, res) => {
  try {
    const meal = await Meal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }

    res.json({ meal });
  } catch (error) {
    logger.error('Update meal error:', error);
    res.status(500).json({ error: 'Failed to update meal' });
  }
};

// @desc    Delete meal
// @route   DELETE /api/meals/:id
// @access  Private
export const deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }

    res.json({ message: 'Meal deleted' });
  } catch (error) {
    logger.error('Delete meal error:', error);
    res.status(500).json({ error: 'Failed to delete meal' });
  }
};
