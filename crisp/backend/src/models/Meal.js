/**
 * Meal Model
 * Schema for user-generated meals and recipes
 */

import mongoose from 'mongoose';

const mealSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Meal name is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    ingredients: [
      {
        name: String,
        quantity: String,
        calories: Number,
        protein: Number,
        carbs: Number,
        fat: Number,
      },
    ],
    instructions: {
      type: String,
      trim: true,
    },
    macros: {
      calories: { type: Number, required: true },
      protein: { type: Number, required: true },
      carbs: { type: Number, required: true },
      fat: { type: Number, required: true },
    },
    servings: {
      type: Number,
      default: 1,
    },
    tags: [String],
    favorite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Index for faster queries
mealSchema.index({ userId: 1, createdAt: -1 });
mealSchema.index({ userId: 1, favorite: 1 });

const Meal = mongoose.model('Meal', mealSchema);

export default Meal;
