/**
 * Unified Chat Controller
 * Handles all chat interactions with automatic intent detection and image uploads
 */

import ChatMessage from '../models/ChatMessage.js';
import ChatThread from '../models/ChatThread.js';
import CalorieLog from '../models/CalorieLog.js';
import { detectIntent } from '../services/intent.service.js';
import {
  generateMealResponse,
  generateCalorieResponse,
  generateUnifiedResponse,
  analyzeFoodImage
} from '../services/gemini.service.js';
import { broadcastMessage } from '../services/websocket.service.js';
import { logger } from '../utils/logger.js';
import { fileToBase64 } from '../services/upload.service.js';

/**
 * Helper: Auto-log calories to daily log
 */
async function autoLogCalories(userId, foods, imageUrl = null) {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let log = await CalorieLog.findOne({ userId, date: today });
    if (!log) {
      log = new CalorieLog({ userId, date: today, entries: [] });
    }

    for (const food of foods) {
      log.entries.push({
        foodName: food.name || 'Food item',
        calories: food.calories || 0,
        protein: food.protein || 0,
        carbs: food.carbs || 0,
        fat: food.fat || 0,
        quantity: food.quantity || '1 serving',
        imageUrl,
        source: imageUrl ? 'image' : 'chat',
        timestamp: new Date(),
      });
    }

    log.recalculateTotals();
    await log.save();
    logger.info(`Auto-logged ${foods.length} food items for user ${userId}`);
    return log._id;
  } catch (error) {
    logger.error('Auto-log calories error:', error);
    throw error;
  }
}

// @desc    Send unified chat message (with optional image)
// @route   POST /api/chat
// @access  Private
export const sendMessage = async (req, res) => {
  try {
    const { message, mode, threadId } = req.body;
    const userId = req.user._id;
    const imageFile = req.file; // Multer attachment

    // Get or create thread
    let thread;
    if (threadId) {
      thread = await ChatThread.findOne({ _id: threadId, userId });
      if (!thread) {
        return res.status(404).json({ error: 'Thread not found' });
      }
    } else {
      // Create new thread for this conversation
      thread = await ChatThread.create({
        userId,
        title: message ? message.substring(0, 50) : 'New Chat'
      });
    }

    // Build attachments array
    const attachments = [];
    if (imageFile) {
      attachments.push({
        type: 'image',
        url: `/uploads/${imageFile.filename}`,
        filename: imageFile.originalname,
        mimeType: imageFile.mimetype,
      });
    }

    // Save user message
    const userMessage = await ChatMessage.create({
      userId,
      threadId: thread._id,
      role: 'user',
      content: message || '📷 Uploaded an image',
      mode: mode || 'unified',
      attachments,
    });

    let response;
    let metadata = {};

    // Handle different modes
    if (imageFile) {
      // Image analysis mode
      const imageBase64 = fileToBase64(imageFile.path);
      response = await analyzeFoodImage(imageBase64, imageFile.mimetype);
      metadata.intent = 'image_analysis';

      // Auto-log if foods detected
      if (response.foods && response.foods.length > 0) {
        try {
          const logId = await autoLogCalories(userId, response.foods, `/uploads/${imageFile.filename}`);
          metadata.logged = true;
          metadata.logId = logId;
          metadata.macros = response.macros;
          response.content += '\n\n✅ Added to your daily log!';
        } catch (err) {
          response.content += '\n\n⚠️ Could not add to log automatically.';
        }
      }
    } else if (mode === 'unified' || !mode) {
      // Unified mode - auto-detect intent
      response = await generateUnifiedResponse(message, req.user);
      metadata.intent = response.intent;

      // Auto-log if food logging intent
      if (response.intent === 'log_food' && response.foods && response.foods.length > 0) {
        try {
          const logId = await autoLogCalories(userId, response.foods);
          metadata.logged = true;
          metadata.logId = logId;
          metadata.macros = response.macros;

          if (!response.content.includes('✅')) {
            response.content += '\n\n✅ Added to your daily log!';
          }
        } catch (err) {
          response.content += '\n\n⚠️ Could not add to log automatically.';
        }
      }
    } else if (mode === 'meal') {
      // Legacy meal mode
      response = await generateMealResponse(message, req.user);
      const intent = await detectIntent(message, mode);
      metadata.intent = intent.type;
      metadata.entities = intent.entities;
    } else if (mode === 'calories') {
      // Legacy calories mode
      const intent = await detectIntent(message, mode);
      response = await generateCalorieResponse(message, intent);
      metadata.intent = intent.type;
      metadata.macros = response.macros;

      // Auto-log
      if (response.macros && response.foods && response.foods.length > 0) {
        try {
          const logId = await autoLogCalories(userId, response.foods);
          metadata.logged = true;
          metadata.logId = logId;
          response.content += '\n\n✅ Added to your daily log!';
        } catch (err) {
          response.content += '\n\n⚠️ Could not add to log automatically.';
        }
      }
    }

    // Save assistant message
    const assistantMessage = await ChatMessage.create({
      userId,
      threadId: thread._id,
      role: 'assistant',
      content: response.content,
      mode: mode || 'unified',
      metadata,
    });

    // Update thread
    thread.lastMessage = response.content.substring(0, 100);
    thread.messageCount = (thread.messageCount || 0) + 2;
    thread.updatedAt = new Date();
    await thread.save();

    // Broadcast via WebSocket
    broadcastMessage(userId.toString(), {
      type: 'chat_message',
      threadId: thread._id,
      data: {
        userMessage: userMessage.toObject(),
        assistantMessage: assistantMessage.toObject(),
      },
    });

    res.json({
      userMessage,
      assistantMessage,
      thread,
      metadata,
    });
  } catch (error) {
    logger.error('Chat error:', error);
    res.status(500).json({ error: 'Chat request failed' });
  }
};

// @desc    Get chat history (backward compatible)
// @route   GET /api/chat/history
// @access  Private
export const getChatHistory = async (req, res) => {
  try {
    const { limit = 50, mode, threadId } = req.query;

    const query = { userId: req.user._id };
    if (mode) query.mode = mode;
    if (threadId) query.threadId = threadId;

    const messages = await ChatMessage.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({ messages: messages.reverse() });
  } catch (error) {
    logger.error('Get chat history error:', error);
    res.status(500).json({ error: 'Failed to get chat history' });
  }
};
