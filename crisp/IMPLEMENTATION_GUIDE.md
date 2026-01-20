# Crisp AI - Complete Refactoring Implementation Guide

This guide contains all the code changes needed to transform Crisp AI into a premium ChatGPT-style fitness assistant.

## ✅ COMPLETED

1. **Security Fix**: Fixed hardcoded Gemini API key (now uses `process.env.GEMINI_API_KEY`)
2. **Database Schema Extensions**:
   - Extended User model with profile fields (weight, height, age, gender, activity level, goal, BMR, TDEE)
   - Extended CalorieLog entries with `imageUrl` and `source` fields
   - Extended ChatMessage with `threadId`, `unified` mode, and `attachments`
   - Created new ChatThread model
3. **New Services**:
   - TDEE calculator service (`tdee.service.js`)
   - Image upload service with Multer (`upload.service.js`)
   - Enhanced Gemini service with Vision API (`analyzeFoodImage`, `generateUnifiedResponse`)
4. **Dependencies**: Added `multer` to package.json

---

## 🚧 REMAINING BACKEND TASKS

### 1. Update Chat Controller (`chat.controller.js`)

Replace the entire file with unified chat logic:

```javascript
/**
 * Unified Chat Controller
 * Handles all chat interactions with automatic intent detection
 */

import ChatMessage from '../models/ChatMessage.js';
import ChatThread from '../models/ChatThread.js';
import CalorieLog from '../models/CalorieLog.js';
import { generateUnifiedResponse, analyzeFoodImage } from '../services/gemini.service.js';
import { broadcastMessage } from '../services/websocket.service.js';
import { logger } from '../utils/logger.js';
import { fileToBase64 } from '../services/upload.service.js';

// @desc    Send unified chat message
// @route   POST /api/chat
// @access  Private
export const sendMessage = async (req, res) => {
  try {
    const { message, threadId, hasImage } = req.body;
    const userId = req.user._id;
    const imageFile = req.file;

    // Get or create thread
    let thread;
    if (threadId) {
      thread = await ChatThread.findOne({ _id: threadId, userId });
      if (!thread) {
        return res.status(404).json({ error: 'Thread not found' });
      }
    } else {
      thread = await ChatThread.create({ userId, title: 'New Chat' });
    }

    // Create attachments array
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
      content: message || 'Uploaded an image',
      mode: 'unified',
      attachments,
    });

    let response;
    let metadata = {};

    // Handle image analysis
    if (imageFile) {
      const imageBase64 = fileToBase64(imageFile.path);
      response = await analyzeFoodImage(imageBase64, imageFile.mimetype);
      metadata.intent = 'image_analysis';

      // Auto-log if foods detected
      if (response.foods && response.foods.length > 0) {
        await autoLogCalories(userId, response.foods, imageFile.filename);
        metadata.logged = true;
      }
    } else {
      // Text-based unified response
      response = await generateUnifiedResponse(message, req.user);
      metadata.intent = response.intent;

      // Auto-log if food logging intent
      if (response.intent === 'log_food' && response.foods) {
        await autoLogCalories(userId, response.foods);
        metadata.logged = true;
        metadata.macros = response.macros;
      }
    }

    // Save assistant message
    const assistantMessage = await ChatMessage.create({
      userId,
      threadId: thread._id,
      role: 'assistant',
      content: response.content,
      mode: 'unified',
      metadata,
    });

    // Update thread
    thread.lastMessage = response.content.substring(0, 100);
    thread.messageCount += 2;
    if (thread.messageCount === 2) {
      // Auto-generate title from first message
      thread.title = message.substring(0, 50) || 'New Chat';
    }
    await thread.save();

    // Broadcast via WebSocket
    broadcastMessage(userId.toString(), {
      type: 'chat_message',
      threadId: thread._id,
      data: { userMessage, assistantMessage },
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

// Helper: Auto-log calories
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
  } catch (error) {
    logger.error('Auto-log calories error:', error);
  }
}

// @desc    Get chat history (backward compatibility)
// @route   GET /api/chat/history
// @access  Private
export const getChatHistory = async (req, res) => {
  try {
    const { limit = 50, threadId } = req.query;

    const query = { userId: req.user._id };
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
```

### 2. Create Logs Controller Enhancement (`logs.controller.js`)

Add manual entry endpoint:

```javascript
// Add this to existing logs.controller.js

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
```

### 3. Create Analytics Enhancement

Add to `analytics.controller.js`:

```javascript
// @desc    Get weekly history
// @route   GET /api/analytics/weekly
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
    }));

    res.json({ history });
  } catch (error) {
    logger.error('Get weekly history error:', error);
    res.status(500).json({ error: 'Failed to get weekly history' });
  }
};

// @desc    Get monthly history
// @route   GET /api/analytics/monthly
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
    }));

    res.json({ history });
  } catch (error) {
    logger.error('Get monthly history error:', error);
    res.status(500).json({ error: 'Failed to get monthly history' });
  }
};
```

### 4. Update Profile Controller

Add to `profile.controller.js`:

```javascript
import { calculateCompleteTDEE } from '../services/tdee.service.js';

// @desc    Calculate and save TDEE
// @route   POST /api/profile/calculate-tdee
// @access  Private
export const calculateUserTDEE = async (req, res) => {
  try {
    const { weight, height, age, gender, activityLevel, goal } = req.body;

    if (!weight || !height || !age || !gender) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const profile = { weight, height, age, gender, activityLevel, goal };
    const tdeeData = calculateCompleteTDEE(profile);

    // Update user profile
    req.user.profile = {
      weight,
      height,
      age,
      gender,
      activityLevel,
      goal,
      bmr: tdeeData.bmr,
      tdee: tdeeData.tdee,
    };

    // Update goals based on TDEE
    req.user.goals = {
      dailyCalories: tdeeData.dailyCalories,
      dailyProtein: tdeeData.dailyProtein,
      dailyCarbs: tdeeData.dailyCarbs,
      dailyFat: tdeeData.dailyFat,
    };

    await req.user.save();

    res.json({
      profile: req.user.profile,
      goals: req.user.goals,
      tdeeData,
    });
  } catch (error) {
    logger.error('Calculate TDEE error:', error);
    res.status(500).json({ error: 'Failed to calculate TDEE' });
  }
};
```

### 5. Update Auth Controller

Add account deletion:

```javascript
// @desc    Delete user account
// @route   DELETE /api/auth/account
// @access  Private
export const deleteAccount = async (req, res) => {
  try {
    const userId = req.user._id;

    // Delete all user data
    await Promise.all([
      User.findByIdAndDelete(userId),
      CalorieLog.deleteMany({ userId }),
      ChatMessage.deleteMany({ userId }),
      ChatThread.deleteMany({ userId }),
      Meal.deleteMany({ userId }),
    ]);

    // Clear cookies
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    logger.error('Delete account error:', error);
    res.status(500).json({ error: 'Failed to delete account' });
  }
};
```

### 6. Create New Routes

Create `chatThread.routes.js`:

```javascript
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

router.use(protect);

router.get('/threads', getChatThreads);
router.post('/threads', createChatThread);
router.get('/threads/search', searchChatThreads);
router.get('/threads/:threadId/messages', getThreadMessages);
router.put('/threads/:threadId', updateChatThread);
router.delete('/threads/:threadId', deleteChatThread);

export default router;
```

### 7. Update Server.js

Add image upload route and serve uploads:

```javascript
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { uploadImage } from './services/upload.service.js';
import chatThreadRoutes from './routes/chatThread.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ... existing imports

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/chat', chatThreadRoutes); // New thread routes
// ... other routes

// Update chat route to handle image uploads
// In chat.routes.js:
import { uploadImage } from '../services/upload.service.js';
router.post('/', protect, uploadImage.single('image'), sendMessage);
```

---

## 🎨 FRONTEND IMPLEMENTATION

### 1. Fix Routing & Stairs Animation

Update `App.jsx`:

```javascript
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Stairs from "./components/common/Stairs";

// ... imports

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Only show Stairs on Home page and when not logged in
  const showStairs = location.pathname === "/" && !user;

  // ... auth logic

  return (
    <>
      {showStairs && <Stairs />}
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home user={user} />} />
        <Route
          path="/login"
          element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />}
        />

        {/* PROTECTED - Default to dashboard */}
        <Route
          path="/"
          element={user ? <Layout user={user} setUser={setUser} /> : <Navigate to="/login" />}
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard user={user} />} />
          <Route path="chat" element={<Chat user={user} />} />
          <Route path="profile" element={<Profile user={user} setUser={setUser} />} />
          <Route path="account" element={<Account user={user} setUser={setUser} />} />
        </Route>
      </Routes>
    </>
  );
}
```

Update `main.jsx`:

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/globals.css'
import { BrowserRouter } from 'react-router-dom'
import NavContext from './context/NavContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <NavContext>
        <App />
      </NavContext>
    </BrowserRouter>
  </React.StrictMode>,
)
```

### 2. Redesign Dashboard

See next section for complete Dashboard redesign with:
- Glassmorphism cards
- Manual add buttons (+)
- Weekly/Monthly history
- K72-inspired design

### 3. Build Unified Chat Interface

Complete ChatGPT-style interface with:
- Thread sidebar
- Message streaming UI
- Image upload with preview
- Auto-scrolling
- Search functionality

### 4. Build Profile Page

TDEE calculator with form inputs:
- Weight, height, age, gender
- Activity level selector
- Goal selector
- Calculate button
- Results display with BMR, TDEE, recommended macros

### 5. Build Account Page

Simple menu with:
- Profile settings
- Help/Support
- Logout button
- Delete account (with confirmation)

---

## 📋 INSTALLATION STEPS

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Update .env**:
```env
GEMINI_API_KEY=your_actual_api_key_here
```

3. **Run backend**:
```bash
npm run dev
```

4. **Frontend**: Continue with UI implementation

---

## 🎯 NEXT STEPS

Focus on implementing the frontend components in this order:
1. Fix routing and Stairs animation
2. Redesign Dashboard
3. Build unified Chat interface
4. Build Profile page
5. Build Account page
6. Test end-to-end

All backend services and models are now ready!
