/**
 * Error Handling Middleware
 * Centralized error handling and responses
 */

import { isCelebrateError } from 'celebrate';
import { logger } from '../utils/logger.js';

export const errorHandler = (err, req, res, next) => {
  logger.error('Error:', err);

  // Celebrate validation errors
  if (isCelebrateError(err)) {
    const errorBody = err.details.get('body') || err.details.get('params') || err.details.get('query');
    const errorMessage = errorBody ? errorBody.details[0].message : 'Validation error';
    return res.status(400).json({ error: errorMessage });
  }

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: errors[0] || 'Validation error' });
  }

  // Mongoose duplicate key errors
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(400).json({ error: `${field} already exists` });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: 'Token expired' });
  }

  // Default error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Server error';

  res.status(statusCode).json({
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
