/**
 * Analytics Routes
 */

import express from 'express';
import {
  getDailyStats,
  getWeeklyStats,
  getMacroTrends,
  getWeeklyHistory,
  getMonthlyHistory,
} from '../controllers/analytics.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/daily', protect, getDailyStats);
router.get('/weekly', protect, getWeeklyStats);
router.get('/trends', protect, getMacroTrends);
router.get('/history/weekly', protect, getWeeklyHistory);
router.get('/history/monthly', protect, getMonthlyHistory);

export default router;
