/**
 * Validation Middleware
 * Request validation using Joi schemas
 */

import { celebrate, Joi, Segments } from 'celebrate';

// Auth validation schemas
export const registerValidation = celebrate({
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string()
      .min(8)
      .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
      .required()
      .messages({
        'string.pattern.base': 'Password must contain uppercase, lowercase, number, and special character',
      }),
  }),
});

export const loginValidation = celebrate({
  [Segments.BODY]: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
});

// Chat validation
export const chatValidation = celebrate({
  [Segments.BODY]: Joi.object({
    message: Joi.string().min(1).max(1000).required(),
    mode: Joi.string().valid('meal', 'calories').required(),
  }),
});

// Meal validation
export const mealValidation = celebrate({
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(1).max(100).required(),
    description: Joi.string().max(500).allow(''),
    ingredients: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        quantity: Joi.string().required(),
        calories: Joi.number().min(0),
        protein: Joi.number().min(0),
        carbs: Joi.number().min(0),
        fat: Joi.number().min(0),
      })
    ),
    instructions: Joi.string().max(2000).allow(''),
    macros: Joi.object({
      calories: Joi.number().min(0).required(),
      protein: Joi.number().min(0).required(),
      carbs: Joi.number().min(0).required(),
      fat: Joi.number().min(0).required(),
    }).required(),
    servings: Joi.number().min(1).default(1),
    tags: Joi.array().items(Joi.string()),
  }),
});

// Log validation
export const logValidation = celebrate({
  [Segments.BODY]: Joi.object({
    foodName: Joi.string().required(),
    calories: Joi.number().min(0).required(),
    protein: Joi.number().min(0).required(),
    carbs: Joi.number().min(0).required(),
    fat: Joi.number().min(0).required(),
    quantity: Joi.string().default('1 serving'),
    mealId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/),
  }),
});

// Profile validation
export const profileValidation = celebrate({
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(50),
    goals: Joi.object({
      dailyCalories: Joi.number().min(0),
      dailyProtein: Joi.number().min(0),
      dailyCarbs: Joi.number().min(0),
      dailyFat: Joi.number().min(0),
    }),
    preferences: Joi.object({
      dietaryRestrictions: Joi.array().items(Joi.string()),
      allergies: Joi.array().items(Joi.string()),
      favoriteIngredients: Joi.array().items(Joi.string()),
    }),
  }),
});
