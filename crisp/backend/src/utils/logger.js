/**
 * Logger Utility
 * Centralized logging for the application
 */

const LOG_LEVELS = {
  ERROR: 'ERROR',
  WARN: 'WARN',
  INFO: 'INFO',
  DEBUG: 'DEBUG',
};

const formatMessage = (level, ...args) => {
  const timestamp = new Date().toISOString();
  const message = args.map(arg => 
    typeof arg === 'object' ? JSON.stringify(arg) : arg
  ).join(' ');
  
  return `[${timestamp}] [${level}] ${message}`;
};

export const logger = {
  error: (...args) => console.error(formatMessage(LOG_LEVELS.ERROR, ...args)),
  warn: (...args) => console.warn(formatMessage(LOG_LEVELS.WARN, ...args)),
  info: (...args) => console.log(formatMessage(LOG_LEVELS.INFO, ...args)),
  debug: (...args) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(formatMessage(LOG_LEVELS.DEBUG, ...args));
    }
  },
};
