/**
 * Chat Thread Model
 * Schema for organizing chat conversations
 */

import mongoose from 'mongoose';

const chatThreadSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      default: 'New Chat',
      trim: true,
    },
    lastMessage: {
      type: String,
      trim: true,
    },
    messageCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Index for user's chat threads
chatThreadSchema.index({ userId: 1, updatedAt: -1 });

const ChatThread = mongoose.model('ChatThread', chatThreadSchema);

export default ChatThread;
