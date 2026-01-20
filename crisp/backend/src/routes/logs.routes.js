/**
 * Logs Routes
 */

import express from 'express';
import {
  getLogs,
  getDailyLog,
  addLogEntry,
  deleteLogEntry,
  addManualEntry,
} from '../controllers/logs.controller.js';
import { logValidation } from '../middleware/validation.middleware.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', protect, getLogs);
router.get('/daily', protect, getDailyLog);
router.post('/', protect, logValidation, addLogEntry);
router.post('/manual', protect, addManualEntry);
router.delete('/:logId/entries/:entryId', protect, deleteLogEntry);

export default router;
