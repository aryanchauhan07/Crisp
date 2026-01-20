/**
 * Calorie Log Model
 * Schema for daily calorie/macro tracking
 */

import mongoose from 'mongoose';

const calorieLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    entries: [
      {
        foodName: { type: String, required: true },
        calories: { type: Number, required: true },
        protein: { type: Number, required: true },
        carbs: { type: Number, required: true },
        fat: { type: Number, required: true },
        quantity: { type: String, default: '1 serving' },
        mealId: { type: mongoose.Schema.Types.ObjectId, ref: 'Meal' },
        imageUrl: { type: String }, // For uploaded food images
        source: {
          type: String,
          enum: ['chat', 'manual', 'image'],
          default: 'chat'
        },
        timestamp: { type: Date, default: Date.now },
      },
    ],
    totals: {
      calories: { type: Number, default: 0 },
      protein: { type: Number, default: 0 },
      carbs: { type: Number, default: 0 },
      fat: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

// Compound index for daily logs
calorieLogSchema.index({ userId: 1, date: 1 }, { unique: true });

// Method to recalculate totals
calorieLogSchema.methods.recalculateTotals = function () {
  this.totals = this.entries.reduce(
    (acc, entry) => ({
      calories: acc.calories + entry.calories,
      protein: acc.protein + entry.protein,
      carbs: acc.carbs + entry.carbs,
      fat: acc.fat + entry.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
};

const CalorieLog = mongoose.model('CalorieLog', calorieLogSchema);

export default CalorieLog;
