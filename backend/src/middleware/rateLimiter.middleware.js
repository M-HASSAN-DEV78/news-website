const rateLimit = require('express-rate-limit');
const { RATE_LIMIT_WINDOW_MINUTES, RATE_LIMIT_MAX_REQUESTS } = require('../config/env');

/**
 * General-purpose limiter applied to the whole API.
 */
const apiLimiter = rateLimit({
  windowMs: RATE_LIMIT_WINDOW_MINUTES * 60 * 1000,
  max: RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: 'Too many requests. Please try again later.',
  },
});

/**
 * Stricter limiter for sensitive auth endpoints (login, forgot-password)
 * to slow down brute-force / credential-stuffing attempts.
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: 'Too many attempts. Please try again later.',
  },
});

module.exports = { apiLimiter, authLimiter };
