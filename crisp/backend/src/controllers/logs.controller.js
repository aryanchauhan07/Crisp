/**
 * Logs Controller
 * Handles calorie/macro logging
 */

import CalorieLog from '../models/CalorieLog.js';
import { logger } from '../utils/logger.js';

// @desc    Get logs for a date range
// @route   GET /api/logs
// @access  Private
export const getLogs = async (req, res) => {
  try {
    const { startDate, endDate, limit = 30 } = req.query;
    
    const query = { userId: req.user._id };
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const logs = await Meal.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit));

    res.json({ logs });
  } catch (error) {
    logger.error('Get logs error:', error);
    res.status(500).json({ error: 'Failed to get logs' });
  }
};

// @desc    Get daily log
// @route   GET /api/logs/daily
// @access  Private
export const getDailyLog = async (req, res) => {
  try {
    const { date } = req.query;
    const logDate = date ? new Date(date) : new Date();
    
    // Set to start of day
    logDate.setHours(0, 0, 0, 0);

    let log = await CalorieLog.findOne({
      userId: req.user._id,
      date: logDate,
    });

    if (!log) {
      log = await CalorieLog.create({
        userId: req.user._id,
        date: logDate,
        entries: [],
        totals: { calories: 0, protein: 0, carbs: 0, fat: 0 },
      });
    }

    res.json({ log });
  } catch (error) {
    logger.error('Get daily log error:', error);
    res.status(500).json({ error: 'Failed to get daily log' });
  }
};

// @desc    Add entry to log
// @route   POST /api/logs
// @access  Private
export const addLogEntry = async (req, res) => {
  try {
    const { foodName, calories, protein, carbs, fat, quantity, mealId } = req.body;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let log = await CalorieLog.findOne({
      userId: req.user._id,
      date: today,
    });

    if (!log) {
      log = new CalorieLog({
        userId: req.user._id,
        date: today,
        entries: [],
      });
    }

    log.entries.push({
      foodName,
      calories,
      protein,
      carbs,
      fat,
      quantity,
      mealId,
    });

    log.recalculateTotals();
    await log.save();

    res.status(201).json({ log });
  } catch (error) {
    logger.error('Add log entry error:', error);
    res.status(500).json({ error: 'Failed to add log entry' });
  }
};

// @desc    Delete log entry
// @route   DELETE /api/logs/:logId/entries/:entryId
// @access  Private
export const deleteLogEntry = async (req, res) => {
  try {
    const { logId, entryId } = req.params;

    const log = await CalorieLog.findOne({
      _id: logId,
      userId: req.user._id,
    });

    if (!log) {
      return res.status(404).json({ error: 'Log not found' });
    }

    log.entries = log.entries.filter(entry => entry._id.toString() !== entryId);
    log.recalculateTotals();
    await log.save();

    res.json({ log });
  } catch (error) {
    logger.error('Delete log entry error:', error);
    res.status(500).json({ error: 'Failed to delete entry' });
  }
};

// @desc    Manually add macro entry
// @route   POST /api/logs/manual
// @access  Private
export const addManualEntry = async (req, res) => {
  try {
    const { calories, protein, carbs, fat, foodName, quantity } = req.body;
    const userId = req.user._id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let log = await CalorieLog.findOne({ userId, date: today });
    if (!log) {
      log = new CalorieLog({ userId, date: today, entries: [] });
    }

    log.entries.push({
      foodName: foodName || 'Manual Entry',
      calories: calories || 0,
      protein: protein || 0,
      carbs: carbs || 0,
      fat: fat || 0,
      quantity: quantity || '1 serving',
      source: 'manual',
      timestamp: new Date(),
    });

    log.recalculateTotals();
    await log.save();

    res.json({ log });
  } catch (error) {
    logger.error('Manual entry error:', error);
    res.status(500).json({ error: 'Failed to add manual entry' });
  }
};
