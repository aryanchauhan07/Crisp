/**
 * Gemini AI Service
 * Integration with Google Gemini API for AI-powered responses
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import { logger } from "../utils/logger.js";
import { calculateMacros } from "./nutrition.service.js";

const genAI = new GoogleGenerativeAI("AIzaSyADABIOqcjSJmJuvJJeM5BW9b3rcqJ1vfQ");

/**
 * Generate meal recipe response
 */
export const generateMealResponse = async (userMessage, user) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
You are an expert chef and nutritionist assistant.

User question: "${userMessage}"

User preferences:
- Dietary restrictions: ${user?.preferences?.dietaryRestrictions?.join(", ") || "None"}
- Allergies: ${user?.preferences?.allergies?.join(", ") || "None"}
- Favorite ingredients: ${user?.preferences?.favoriteIngredients?.join(", ") || "None"}
- Daily calorie goal: ${user?.goals?.dailyCalories || "Not specified"} kcal

Provide:
1. Recipe name  
2. Ingredients with quantities  
3. Step-by-step cooking instructions  
4. Estimated macros per serving (calories, protein, carbs, fat)

Tone: friendly, helpful, fitness-focused.
Include meal prep tips or variations.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return {
      content: text,
      type: "meal_recipe",
    };
  } catch (error) {
    console.error(error);
    logger.error("Gemini meal response error:", error);

    return {
      content:
        "I'm having trouble connecting to my AI right now. Try asking for a simple recipe like oats with peanut butter and banana!",
      type: "fallback",
    };
  }
};

/**
 * Analyze food image using Gemini Vision
 * @param {String} imageBase64 - Base64 encoded image
 * @returns {Object} Detected foods with macros
 */
export const analyzeFoodImage = async (imageBase64, mimeType = 'image/jpeg') => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `Analyze this food image and identify all food items visible.

Return ONLY valid JSON in this exact format:
{
  "foods": [
    {
      "name": "food item name",
      "quantity": "estimated amount with unit",
      "calories": estimated_calories_number,
      "protein": estimated_protein_grams,
      "carbs": estimated_carbs_grams,
      "fat": estimated_fat_grams
    }
  ]
}

Be as accurate as possible with portion sizes.
Return ONLY JSON. No markdown. No explanation.`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: imageBase64,
          mimeType: mimeType,
        },
      },
    ]);

    const response = result.response;
    let text = response.text().trim();

    // Remove markdown formatting
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      logger.warn("Gemini Vision JSON parse failed.");
      return {
        foods: [],
        macros: { calories: 0, protein: 0, carbs: 0, fat: 0 },
      };
    }

    const macros = data.foods.reduce(
      (acc, food) => ({
        calories: acc.calories + (food.calories || 0),
        protein: acc.protein + (food.protein || 0),
        carbs: acc.carbs + (food.carbs || 0),
        fat: acc.fat + (food.fat || 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    return {
      content: JSON.stringify(data, null, 2),
      macros,
      foods: data.foods,
      type: "image_analysis",
    };
  } catch (error) {
    logger.error("Gemini Vision error:", error);
    return {
      content: "Unable to analyze image. Please describe the food manually.",
      macros: { calories: 0, protein: 0, carbs: 0, fat: 0 },
      foods: [],
      type: "error",
    };
  }
};

/**
 * Generate unified AI response (detects intent automatically)
 * @param {String} userMessage - User's message
 * @param {Object} user - User object with preferences
 * @returns {Object} AI response with detected intent
 */
export const generateUnifiedResponse = async (userMessage, user) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `You are Crisp AI, an expert fitness nutritionist and chef assistant.

User message: "${userMessage}"

User preferences:
- Dietary restrictions: ${user?.preferences?.dietaryRestrictions?.join(", ") || "None"}
- Allergies: ${user?.preferences?.allergies?.join(", ") || "None"}
- Daily calorie goal: ${user?.goals?.dailyCalories || 2000} kcal

DETECT THE INTENT:
1. If user is logging food they ate (e.g., "I ate chicken and rice", "had 2 eggs"), respond with JSON:
{
  "intent": "log_food",
  "foods": [
    {
      "name": "food name",
      "quantity": "amount",
      "calories": number,
      "protein": number,
      "carbs": number,
      "fat": number
    }
  ],
  "message": "Logged! That's [X] calories total."
}

2. If user wants a recipe/meal plan (e.g., "give me a high protein meal", "recipe with chicken"), respond with:
{
  "intent": "generate_meal",
  "message": "**[Recipe Name]**\n\n**Ingredients:**\n- ...\n\n**Instructions:**\n1. ...\n\n**Macros per serving:**\nCalories: X | Protein: Xg | Carbs: Xg | Fat: Xg"
}

3. For general questions, respond with:
{
  "intent": "general",
  "message": "your helpful response"
}

Return ONLY valid JSON.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    let text = response.text().trim();

    // Remove markdown formatting
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    let data = JSON.parse(text);

    // Calculate macros if food logging
    if (data.intent === 'log_food' && data.foods) {
      const macros = data.foods.reduce(
        (acc, food) => ({
          calories: acc.calories + (food.calories || 0),
          protein: acc.protein + (food.protein || 0),
          carbs: acc.carbs + (food.carbs || 0),
          fat: acc.fat + (food.fat || 0),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
      );

      return {
        content: data.message,
        intent: data.intent,
        foods: data.foods,
        macros,
        type: "unified",
      };
    }

    return {
      content: data.message,
      intent: data.intent,
      type: "unified",
    };
  } catch (error) {
    logger.error("Gemini unified response error:", error);
    return {
      content: "I'm having trouble processing that. Could you rephrase?",
      intent: "error",
      type: "fallback",
    };
  }
};

/**
 * Generate calorie tracking response (Strict JSON)
 */
export const generateCalorieResponse = async (userMessage) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
Extract nutritional information from this message:
"${userMessage}"

Return ONLY valid JSON in this format:
{
  "foods": [
    {
      "name": "food item name",
      "quantity": "amount with unit",
      "calories": number,
      "protein": number,
      "carbs": number,
      "fat": number
    }
  ]
}

Use estimation if needed.
Return ONLY JSON. No markdown. No explanation.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    // Remove markdown formatting if Gemini adds it
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      logger.warn("Gemini JSON parse failed. Falling back to nutrition service.");
      data = await calculateMacros(userMessage);
    }

    const macros = data.foods.reduce(
      (acc, food) => ({
        calories: acc.calories + (food.calories || 0),
        protein: acc.protein + (food.protein || 0),
        carbs: acc.carbs + (food.carbs || 0),
        fat: acc.fat + (food.fat || 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    return {
      content: JSON.stringify(data, null, 2),
      macros,
      foods: data.foods,
      type: "calorie_log",
    };
  } catch (error) {
    logger.error("Gemini calorie response error:", error);

    const fallbackData = await calculateMacros(userMessage);

    return {
      content: JSON.stringify(fallbackData, null, 2),
      macros: fallbackData.macros,
      foods: fallbackData.foods,
      type: "fallback",
    };
  }
};
