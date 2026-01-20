/**
 * Chat Message Model
 * Schema for storing chat history
 */

import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    threadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ChatThread',
      index: true,
    },
    role: {
      type: String,
      enum: ['user', 'assistant'],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    mode: {
      type: String,
      enum: ['meal', 'calories', 'unified'], // Added unified mode
      default: 'unified',
    },
    attachments: [
      {
        type: { type: String, enum: ['image', 'file'] },
        url: String,
        filename: String,
        mimeType: String,
      }
    ],
    metadata: {
      intent: String,
      entities: mongoose.Schema.Types.Mixed,
      macros: {
        calories: Number,
        protein: Number,
        carbs: Number,
        fat: Number,
      },
      logged: Boolean, // Whether calories were auto-logged
      logId: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true }
);

// Index for chat history queries
chatMessageSchema.index({ userId: 1, createdAt: -1 });
chatMessageSchema.index({ threadId: 1, createdAt: 1 });

const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema);

export default ChatMessage;
