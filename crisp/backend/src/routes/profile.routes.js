/**
 * Profile Routes
 */

import express from 'express';
import {
  getProfile,
  updateProfile,
  updateGoals,
  calculateUserTDEE,
} from '../controllers/profile.controller.js';
import { profileValidation } from '../middleware/validation.middleware.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', protect, getProfile);
router.put('/', protect, profileValidation, updateProfile);
router.put('/goals', protect, updateGoals);
router.post('/calculate-tdee', protect, calculateUserTDEE);

export default router;
