const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');
const { JWT_SECRET } = require('../config/env');

/**
 * Verifies the JWT (from the Authorization header or an httpOnly cookie),
 * loads the user, and attaches it to req.user. Rejects if the user was
 * deactivated or changed their password after the token was issued.
 */
const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  if (!token) {
    throw ApiError.unauthorized('You are not logged in. Please log in to access this resource.');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, JWT_SECRET);
  } catch (err) {
    throw ApiError.unauthorized('Invalid or expired token. Please log in again.');
  }

  const user = await User.findById(decoded.id).select('+passwordChangedAt');
  if (!user) {
    throw ApiError.unauthorized('The user belonging to this token no longer exists.');
  }

  if (!user.isActive) {
    throw ApiError.forbidden('This account has been deactivated.');
  }

  if (user.passwordChangedAt && decoded.iat * 1000 < new Date(user.passwordChangedAt).getTime()) {
    throw ApiError.unauthorized('Password was changed recently. Please log in again.');
  }

  req.user = user;
  next();
});

/**
 * Populates req.user if a valid token is present, but never rejects
 * the request. Useful for endpoints whose behavior only slightly
 * changes when authenticated (not required by the current spec, but
 * kept available for future public endpoints).
 */
const attachUserIfPresent = asyncHandler(async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const user = await User.findById(decoded.id);
      if (user && user.isActive) req.user = user;
    } catch (err) {
      // Silently ignore invalid tokens for optional-auth routes.
    }
  }

  next();
});

module.exports = { protect, attachUserIfPresent };
