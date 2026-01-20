/**
 * Chat Routes
 */

import express from 'express';
import { sendMessage, getChatHistory } from '../controllers/chat.controller.js';
import { chatValidation } from '../middleware/validation.middleware.js';
import { protect } from '../middleware/auth.middleware.js';
import { chatLimiter } from '../middleware/ratelimit.middleware.js';
import { uploadImage } from '../services/upload.service.js';

const router = express.Router();

// Chat with optional image upload
router.post('/', protect, chatLimiter, uploadImage.single('image'), sendMessage);
router.get('/history', protect, getChatHistory);

export default router;
