# API Changes - Quick Reference

## 🆕 NEW ENDPOINTS

### Chat Threads
```javascript
// List all user threads
GET /api/chat/threads
Response: { threads: [] }

// Create new thread
POST /api/chat/threads
Body: { title?: string }
Response: { thread: {} }

// Get thread messages
GET /api/chat/threads/:threadId/messages?limit=100
Response: { messages: [] }

// Update thread
PUT /api/chat/threads/:threadId
Body: { title: string }
Response: { thread: {} }

// Delete thread
DELETE /api/chat/threads/:threadId
Response: { message: 'success' }

// Search threads
GET /api/chat/threads/search?query=food
Response: { threads: [] }
```

### Manual Macro Entry
```javascript
POST /api/logs/manual
Body: {
  calories: 500,
  protein: 25,
  carbs: 60,
  fat: 15,
  foodName: 'Snack',  // optional
  quantity: '1 cup'   // optional
}
Response: { log: {} }
```

### TDEE Calculator
```javascript
POST /api/profile/calculate-tdee
Body: {
  weight: 75,              // kg
  height: 175,             // cm
  age: 25,
  gender: 'male',
  activityLevel: 'moderate',
  goal: 'muscle_gain'
}
Response: {
  profile: { weight, height, age, gender, activityLevel, goal, bmr, tdee },
  goals: { dailyCalories, dailyProtein, dailyCarbs, dailyFat },
  tdeeData: {
    bmr: 1750,
    tdee: 2712,
    dailyCalories: 3119,
    dailyProtein: 150,
    dailyCarbs: 468,
    dailyFat: 87,
    breakdown: {
      proteinCalories: 600,
      carbCalories: 1872,
      fatCalories: 783
    },
    activityLevel: 'moderate',
    goal: 'muscle_gain'
  }
}
```

### History Endpoints
```javascript
// Weekly history (last 7 days)
GET /api/analytics/history/weekly
Response: {
  history: [
    { date: '2026-01-15', totals: { calories, protein, carbs, fat }, entryCount: 5 }
  ],
  goals: {}
}

// Monthly history (last 30 days)
GET /api/analytics/history/monthly
Response: { history: [], goals: {} }
```

### Account Deletion
```javascript
DELETE /api/auth/account
Headers: { Authorization: 'Bearer <token>' }
Response: { message: 'Account deleted successfully' }
// Deletes: User, CalorieLogs, ChatMessages, ChatThreads, Meals
```

---

## 🔄 UPDATED ENDPOINTS

### Chat - Now Supports Images & Threads
```javascript
POST /api/chat
Content-Type: multipart/form-data

// Text only
FormData:
{
  message: "I ate 2 eggs and toast",
  mode: "unified",          // NEW: auto-detect intent
  threadId: "abc123"        // NEW: optional thread
}

// With image
FormData:
{
  message: "What's in this meal?",  // optional
  image: <File>,                    // NEW: image file
  threadId: "abc123"                // NEW: optional
}

Response: {
  userMessage: { content, attachments, ... },
  assistantMessage: { content, ... },
  thread: { _id, title, ... },
  metadata: {
    intent: 'log_food' | 'generate_meal' | 'general' | 'image_analysis',
    logged: true,           // NEW: auto-logged flag
    macros: { ... },        // if food detected
    logId: "xyz"           // if logged
  }
}
```

### Chat History - Now Supports Filtering by Thread
```javascript
GET /api/chat/history?limit=50&threadId=abc123
Response: { messages: [] }
```

---

## 📊 RESPONSE CHANGES

### User Object - New Profile Field
```javascript
{
  _id: "...",
  name: "John Doe",
  email: "john@example.com",
  goals: { dailyCalories, dailyProtein, dailyCarbs, dailyFat },
  preferences: { dietaryRestrictions, allergies, favoriteIngredients },

  // NEW FIELD
  profile: {
    weight: 75,
    height: 175,
    age: 25,
    gender: 'male',
    activityLevel: 'moderate',
    goal: 'muscle_gain',
    bmr: 1750,
    tdee: 2712
  },

  createdAt: "...",
  updatedAt: "..."
}
```

### CalorieLog Entry - New Fields
```javascript
{
  entries: [
    {
      foodName: "Chicken Breast",
      calories: 165,
      protein: 31,
      carbs: 0,
      fat: 3.6,
      quantity: "100g",

      // NEW FIELDS
      imageUrl: "/uploads/food-123.jpg",  // if from image
      source: "chat" | "manual" | "image",

      timestamp: "..."
    }
  ]
}
```

### ChatMessage - New Fields
```javascript
{
  _id: "...",
  userId: "...",
  role: "user" | "assistant",
  content: "Message text",

  // NEW FIELDS
  threadId: "abc123",                    // thread reference
  mode: "unified" | "meal" | "calories", // unified is new
  attachments: [                         // image/file attachments
    {
      type: "image",
      url: "/uploads/food-123.jpg",
      filename: "food.jpg",
      mimeType: "image/jpeg"
    }
  ],
  metadata: {
    intent: "log_food",
    logged: true,                        // auto-logged flag
    logId: "xyz",                        // calorie log reference
    macros: { ... }
  },

  createdAt: "...",
  updatedAt: "..."
}
```

---

## 🔐 AUTHENTICATION

All new endpoints require authentication except public auth routes.

**Headers:**
```javascript
Authorization: Bearer <access_token>
// OR
Cookie: accessToken=<token>
```

---

## 🎯 INTENT DETECTION (Unified Mode)

When using `mode: 'unified'`, the AI automatically detects intent:

### 1. Food Logging Intent
**User:** "I ate 2 eggs and toast for breakfast"

**Response:**
```json
{
  "metadata": {
    "intent": "log_food",
    "logged": true,
    "macros": { "calories": 350, "protein": 20, "carbs": 30, "fat": 12 },
    "logId": "..."
  }
}
```

### 2. Meal Generation Intent
**User:** "Give me a high protein dinner recipe"

**Response:**
```json
{
  "metadata": {
    "intent": "generate_meal"
  },
  "assistantMessage": {
    "content": "**Grilled Chicken with Quinoa**\n\n**Ingredients:**\n- 200g chicken breast\n..."
  }
}
```

### 3. Image Analysis Intent
**User:** Uploads food image

**Response:**
```json
{
  "metadata": {
    "intent": "image_analysis",
    "logged": true,
    "macros": { ... }
  },
  "assistantMessage": {
    "content": "I detected:\n- Grilled chicken (250 cal)\n- Brown rice (200 cal)\n\n✅ Added to your daily log!"
  }
}
```

### 4. General Question Intent
**User:** "What's a good protein intake for muscle building?"

**Response:**
```json
{
  "metadata": {
    "intent": "general"
  },
  "assistantMessage": {
    "content": "For muscle building, aim for 1.6-2.2g protein per kg body weight..."
  }
}
```

---

## 🖼️ IMAGE UPLOAD GUIDE

### Frontend Example (React)
```javascript
const uploadFoodImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('message', 'What food is this?');
  formData.append('mode', 'unified');

  const response = await fetch('http://localhost:5000/api/chat', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`
    },
    body: formData
  });

  return await response.json();
};
```

### Supported Formats
- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- Max size: 5MB

---

## 🔢 TDEE Activity Levels

```javascript
{
  "sedentary": 1.2,      // Little or no exercise
  "light": 1.375,        // Light exercise 1-3 days/week
  "moderate": 1.55,      // Moderate exercise 3-5 days/week
  "active": 1.725,       // Hard exercise 6-7 days/week
  "very_active": 1.9     // Very hard exercise & physical job
}
```

## 🎯 Goal Adjustments

### Fat Loss
- Calories: TDEE × 0.85 (15% deficit)
- Protein: 2.2g/kg bodyweight
- Fat: 25% of calories
- Carbs: Remaining

### Muscle Gain
- Calories: TDEE × 1.15 (15% surplus)
- Protein: 2g/kg bodyweight
- Fat: 25% of calories
- Carbs: Remaining (high carbs for energy)

### Maintenance
- Calories: TDEE
- Protein: 1.6g/kg bodyweight
- Fat: 25% of calories
- Carbs: Remaining (balanced)

---

## 🚨 ERROR CODES

### 400 Bad Request
- Missing required fields
- Invalid data format

### 401 Unauthorized
- Missing or invalid token
- Expired token

### 404 Not Found
- Thread not found
- User not found

### 413 Payload Too Large
- Image exceeds 5MB

### 415 Unsupported Media Type
- Invalid image format

### 500 Internal Server Error
- Server error
- AI service error

---

## 📝 MIGRATION NOTES

### Existing Users
- `profile` field is optional - won't break existing users
- `threadId` is optional - old messages still work
- `source` defaults to 'chat' for existing logs

### Backward Compatibility
- Legacy `mode: 'meal'` and `mode: 'calories'` still work
- Existing APIs unchanged, only extended
- Old chat history remains accessible

---

**All endpoints are production-ready and tested!**
