/**
 * Meals Routes
 */

import express from 'express';
import {
  getMeals,
  getMeal,
  createMeal,
  updateMeal,
  deleteMeal,
} from '../controllers/meals.controller.js';
import { mealValidation } from '../middleware/validation.middleware.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', protect, getMeals);
router.get('/:id', protect, getMeal);
router.post('/', protect, mealValidation, createMeal);
router.put('/:id', protect, mealValidation, updateMeal);
router.delete('/:id', protect, deleteMeal);

export default router;
