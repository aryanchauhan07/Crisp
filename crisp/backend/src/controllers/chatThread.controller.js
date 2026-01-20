/**
 * Chat Thread Controller
 * Handles chat thread creation, management, and retrieval
 */

import ChatThread from '../models/ChatThread.js';
import ChatMessage from '../models/ChatMessage.js';
import { logger } from '../utils/logger.js';

// @desc    Get all chat threads for user
// @route   GET /api/chat/threads
// @access  Private
export const getChatThreads = async (req, res) => {
  try {
    const threads = await ChatThread.find({
      userId: req.user._id,
      isActive: true,
    })
      .sort({ updatedAt: -1 })
      .limit(50);

    res.json({ threads });
  } catch (error) {
    logger.error('Get chat threads error:', error);
    res.status(500).json({ error: 'Failed to get chat threads' });
  }
};

// @desc    Create new chat thread
// @route   POST /api/chat/threads
// @access  Private
export const createChatThread = async (req, res) => {
  try {
    const { title } = req.body;

    const thread = await ChatThread.create({
      userId: req.user._id,
      title: title || 'New Chat',
    });

    res.status(201).json({ thread });
  } catch (error) {
    logger.error('Create chat thread error:', error);
    res.status(500).json({ error: 'Failed to create chat thread' });
  }
};

// @desc    Get messages in a thread
// @route   GET /api/chat/threads/:threadId/messages
// @access  Private
export const getThreadMessages = async (req, res) => {
  try {
    const { threadId } = req.params;
    const { limit = 100 } = req.query;

    // Verify thread belongs to user
    const thread = await ChatThread.findOne({
      _id: threadId,
      userId: req.user._id,
    });

    if (!thread) {
      return res.status(404).json({ error: 'Thread not found' });
    }

    const messages = await ChatMessage.find({ threadId })
      .sort({ createdAt: 1 })
      .limit(parseInt(limit));

    res.json({ messages });
  } catch (error) {
    logger.error('Get thread messages error:', error);
    res.status(500).json({ error: 'Failed to get messages' });
  }
};

// @desc    Update chat thread title
// @route   PUT /api/chat/threads/:threadId
// @access  Private
export const updateChatThread = async (req, res) => {
  try {
    const { threadId } = req.params;
    const { title } = req.body;

    const thread = await ChatThread.findOneAndUpdate(
      { _id: threadId, userId: req.user._id },
      { title },
      { new: true }
    );

    if (!thread) {
      return res.status(404).json({ error: 'Thread not found' });
    }

    res.json({ thread });
  } catch (error) {
    logger.error('Update chat thread error:', error);
    res.status(500).json({ error: 'Failed to update thread' });
  }
};

// @desc    Delete chat thread
// @route   DELETE /api/chat/threads/:threadId
// @access  Private
export const deleteChatThread = async (req, res) => {
  try {
    const { threadId } = req.params;

    // Soft delete by setting isActive to false
    const thread = await ChatThread.findOneAndUpdate(
      { _id: threadId, userId: req.user._id },
      { isActive: false },
      { new: true }
    );

    if (!thread) {
      return res.status(404).json({ error: 'Thread not found' });
    }

    res.json({ message: 'Thread deleted successfully' });
  } catch (error) {
    logger.error('Delete chat thread error:', error);
    res.status(500).json({ error: 'Failed to delete thread' });
  }
};

// @desc    Search chat threads
// @route   GET /api/chat/threads/search
// @access  Private
export const searchChatThreads = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const threads = await ChatThread.find({
      userId: req.user._id,
      isActive: true,
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { lastMessage: { $regex: query, $options: 'i' } },
      ],
    })
      .sort({ updatedAt: -1 })
      .limit(20);

    res.json({ threads });
  } catch (error) {
    logger.error('Search chat threads error:', error);
    res.status(500).json({ error: 'Failed to search threads' });
  }
};
