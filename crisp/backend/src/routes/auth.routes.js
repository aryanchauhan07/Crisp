/**
 * Authentication Routes
 */

import express from 'express';
import { register, login, refreshToken, logout, getMe, deleteAccount } from '../controllers/auth.controller.js';
import { registerValidation, loginValidation } from '../middleware/validation.middleware.js';
import { protect } from '../middleware/auth.middleware.js';
import { authLimiter } from '../middleware/ratelimit.middleware.js';

const router = express.Router();

router.post('/register', authLimiter, registerValidation, register);
router.post('/login', authLimiter, loginValidation, login);
router.post('/refresh', refreshToken);
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);
router.delete('/account', protect, deleteAccount);

export default router;
