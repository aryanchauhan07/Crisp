/**
 * Analytics Controller
 * Provides nutrition analytics and trends
 */

import CalorieLog from '../models/CalorieLog.js';
import { logger } from '../utils/logger.js';

// @desc    Get daily stats
// @route   GET /api/analytics/daily
// @access  Private
export const getDailyStats = async (req, res) => {
  try {
    const { date } = req.query;
    const queryDate = date ? new Date(date) : new Date();
    queryDate.setHours(0, 0, 0, 0);

    const log = await CalorieLog.findOne({
      userId: req.user._id,
      date: queryDate,
    });

    const stats = {
      date: queryDate,
      consumed: log ? log.totals : { calories: 0, protein: 0, carbs: 0, fat: 0 },
      goals: req.user.goals,
      remaining: {
        calories: req.user.goals.dailyCalories - (log ? log.totals.calories : 0),
        protein: req.user.goals.dailyProtein - (log ? log.totals.protein : 0),
        carbs: req.user.goals.dailyCarbs - (log ? log.totals.carbs : 0),
        fat: req.user.goals.dailyFat - (log ? log.totals.fat : 0),
      },
    };

    res.json({ stats });
  } catch (error) {
    logger.error('Get daily stats error:', error);
    res.status(500).json({ error: 'Failed to get daily stats' });
  }
};

// @desc    Get weekly stats
// @route   GET /api/analytics/weekly
// @access  Private
export const getWeeklyStats = async (req, res) => {
  try {
    const endDate = new Date();
    endDate.setHours(23, 59, 59, 999);
    
    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - 7);
    startDate.setHours(0, 0, 0, 0);

    const logs = await CalorieLog.find({
      userId: req.user._id,
      date: { $gte: startDate, $lte: endDate },
    }).sort({ date: 1 });

    const weeklyTotals = logs.reduce(
      (acc, log) => ({
        calories: acc.calories + log.totals.calories,
        protein: acc.protein + log.totals.protein,
        carbs: acc.carbs + log.totals.carbs,
        fat: acc.fat + log.totals.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    const weeklyAverages = {
      calories: Math.round(weeklyTotals.calories / 7),
      protein: Math.round(weeklyTotals.protein / 7),
      carbs: Math.round(weeklyTotals.carbs / 7),
      fat: Math.round(weeklyTotals.fat / 7),
    };

    res.json({
      period: { startDate, endDate },
      dailyLogs: logs,
      weeklyTotals,
      weeklyAverages,
      goals: req.user.goals,
    });
  } catch (error) {
    logger.error('Get weekly stats error:', error);
    res.status(500).json({ error: 'Failed to get weekly stats' });
  }
};

// @desc    Get macro trends
// @route   GET /api/analytics/trends
// @access  Private
export const getMacroTrends = async (req, res) => {
  try {
    const { days = 30 } = req.query;

    const endDate = new Date();
    endDate.setHours(23, 59, 59, 999);

    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - parseInt(days));
    startDate.setHours(0, 0, 0, 0);

    const logs = await CalorieLog.find({
      userId: req.user._id,
      date: { $gte: startDate, $lte: endDate },
    }).sort({ date: 1 });

    const trends = logs.map(log => ({
      date: log.date,
      ...log.totals,
    }));

    res.json({ trends, goals: req.user.goals });
  } catch (error) {
    logger.error('Get macro trends error:', error);
    res.status(500).json({ error: 'Failed to get trends' });
  }
};

// @desc    Get weekly history
// @route   GET /api/analytics/history/weekly
// @access  Private
export const getWeeklyHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const logs = await CalorieLog.find({
      userId,
      date: { $gte: sevenDaysAgo },
    }).sort({ date: 1 });

    const history = logs.map(log => ({
      date: log.date,
      totals: log.totals,
      entryCount: log.entries.length,
    }));

    res.json({ history, goals: req.user.goals });
  } catch (error) {
    logger.error('Get weekly history error:', error);
    res.status(500).json({ error: 'Failed to get weekly history' });
  }
};

// @desc    Get monthly history
// @route   GET /api/analytics/history/monthly
// @access  Private
export const getMonthlyHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    const logs = await CalorieLog.find({
      userId,
      date: { $gte: thirtyDaysAgo },
    }).sort({ date: 1 });

    const history = logs.map(log => ({
      date: log.date,
      totals: log.totals,
      entryCount: log.entries.length,
    }));

    res.json({ history, goals: req.user.goals });
  } catch (error) {
    logger.error('Get monthly history error:', error);
    res.status(500).json({ error: 'Failed to get monthly history' });
  }
};
