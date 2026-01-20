/**
 * User Model
 * Schema for user authentication and profile
 */

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false,
    },
    goals: {
      dailyCalories: { type: Number, default: 2000 },
      dailyProtein: { type: Number, default: 150 },
      dailyCarbs: { type: Number, default: 200 },
      dailyFat: { type: Number, default: 65 },
    },
    preferences: {
      dietaryRestrictions: [String],
      allergies: [String],
      favoriteIngredients: [String],
    },
    profile: {
      weight: { type: Number }, // in kg
      height: { type: Number }, // in cm
      age: { type: Number },
      gender: { type: String, enum: ['male', 'female', 'other'] },
      activityLevel: {
        type: String,
        enum: ['sedentary', 'light', 'moderate', 'active', 'very_active'],
        default: 'moderate'
      },
      goal: {
        type: String,
        enum: ['fat_loss', 'muscle_gain', 'maintenance'],
        default: 'maintenance'
      },
      bmr: { type: Number }, // Basal Metabolic Rate
      tdee: { type: Number }, // Total Daily Energy Expenditure
    },
    refreshToken: { type: String, select: false },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  
  const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_ROUNDS || '12'));
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get user without sensitive data
userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.refreshToken;
  delete obj.__v;
  return obj;
};

const User = mongoose.model('User', userSchema);

export default User;
