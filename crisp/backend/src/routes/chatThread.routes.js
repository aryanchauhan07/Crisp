/**
 * Chat Thread Routes
 * Routes for managing chat conversations/threads
 */

import express from 'express';
import { protect } from '../middleware/auth.middleware.js';
import {
  getChatThreads,
  createChatThread,
  getThreadMessages,
  updateChatThread,
  deleteChatThread,
  searchChatThreads,
} from '../controllers/chatThread.controller.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// Thread management
router.get('/threads', getChatThreads);
router.post('/threads', createChatThread);
router.get('/threads/search', searchChatThreads);
router.get('/threads/:threadId/messages', getThreadMessages);
router.put('/threads/:threadId', updateChatThread);
router.delete('/threads/:threadId', deleteChatThread);

export default router;
