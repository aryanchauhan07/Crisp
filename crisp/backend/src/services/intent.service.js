/**
 * Intent Detection Service
 * Rules-based intent classification with Gemini fallback
 */

import { logger } from '../utils/logger.js';

// Intent patterns for quick classification
const INTENT_PATTERNS = {
  log_food: [
    /i (ate|had|consumed|just ate)/i,
    /log (this|my)/i,
    /add.*to.*log/i,
    /(track|record) (this|my)/i,
  ],
  recipe_request: [
    /(recipe|how to (make|cook|prepare))/i,
    /(show me|give me|suggest|recommend).*recipe/i,
    /(make|cook|prepare).*with/i,
  ],
  macro_query: [
    /(how many|what('s| is)? the) (calories|macros|protein|carbs|fat)/i,
    /calories in/i,
    /nutrition (info|facts|data)/i,
  ],
  greeting: [
    /^(hi|hello|hey|sup|what's up)/i,
  ],
};

// Simple entity extraction (food items)
const extractFoodEntities = (message) => {
  const foods = [];
  const lowerMessage = message.toLowerCase();
  
  // Common food keywords
  const foodKeywords = [
    'chicken', 'beef', 'fish', 'salmon', 'tuna', 'egg', 'eggs',
    'rice', 'pasta', 'bread', 'oatmeal', 'quinoa',
    'banana', 'apple', 'orange', 'berries', 'avocado',
    'broccoli', 'spinach', 'carrot', 'potato', 'sweet potato',
    'milk', 'yogurt', 'cheese', 'protein shake',
    'almonds', 'peanut butter', 'nuts',
  ];

  for (const food of foodKeywords) {
    if (lowerMessage.includes(food)) {
      foods.push(food);
    }
  }

  return foods;
};

/**
 * Detect user intent from message
 * Uses rules-first approach, fallback to Gemini if needed
 */
export const detectIntent = async (message, mode) => {
  try {
    const lowerMessage = message.toLowerCase();

    // Mode-based intent
    if (mode === 'calories') {
      return {
        type: 'log_food',
        confidence: 'high',
        entities: extractFoodEntities(message),
      };
    }

    if (mode === 'meal') {
      // Check if it's a recipe request
      for (const pattern of INTENT_PATTERNS.recipe_request) {
        if (pattern.test(message)) {
          return {
            type: 'recipe_request',
            confidence: 'high',
            entities: extractFoodEntities(message),
          };
        }
      }
      
      return {
        type: 'recipe_request',
        confidence: 'medium',
        entities: extractFoodEntities(message),
      };
    }

    // Check all patterns
    for (const [intent, patterns] of Object.entries(INTENT_PATTERNS)) {
      for (const pattern of patterns) {
        if (pattern.test(message)) {
          return {
            type: intent,
            confidence: 'high',
            entities: extractFoodEntities(message),
          };
        }
      }
    }

    // TODO: If no pattern matches, call Gemini for intent classification
    // This would be a fallback API call with a prompt like:
    // "Classify the intent of this message: '${message}'. 
    //  Return JSON: { intent: 'log_food|recipe_request|macro_query|other', confidence: 0.0-1.0 }"

    return {
      type: 'general',
      confidence: 'low',
      entities: extractFoodEntities(message),
    };
  } catch (error) {
    logger.error('Intent detection error:', error);
    
    return {
      type: 'unknown',
      confidence: 'low',
      entities: [],
    };
  }
};
