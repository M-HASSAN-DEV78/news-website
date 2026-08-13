const crypto = require('crypto');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { generateAccessToken, generateRandomToken } = require('../utils/generateToken');
const { RESET_TOKEN_EXPIRES_MINUTES } = require('../config/env');

const login = async (email, password) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  if (!user.isActive) {
    throw ApiError.forbidden('This account has been deactivated. Contact an administrator.');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const token = generateAccessToken(user);
  return { token, user };
};

const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId).select('+passwordHash');
  if (!user) throw ApiError.notFound('User not found');

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) throw ApiError.badRequest('Current password is incorrect');

  user.password = newPassword; // triggers pre-save hash + passwordChangedAt
  await user.save();

  const token = generateAccessToken(user);
  return { token, user };
};

/**
 * Generates a password reset token for the given email. Returns null
 * (rather than throwing) when no account matches, so controllers can
 * always respond with the same generic message and avoid leaking which
 * emails are registered.
 */
const requestPasswordReset = async (email) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return null;

  const { rawToken, hashedToken } = generateRandomToken();
  user.passwordResetTokenHash = hashedToken;
  user.passwordResetExpires = new Date(Date.now() + RESET_TOKEN_EXPIRES_MINUTES * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  return { rawToken, user };
};

const resetPassword = async (rawToken, newPassword) => {
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

  const user = await User.findOne({
    passwordResetTokenHash: hashedToken,
    passwordResetExpires: { $gt: new Date() },
  }).select('+passwordResetTokenHash +passwordResetExpires');

  if (!user) {
    throw ApiError.badRequest('Password reset token is invalid or has expired');
  }

  user.password = newPassword;
  user.passwordResetTokenHash = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  const token = generateAccessToken(user);
  return { token, user };
};

module.exports = { login, changePassword, requestPasswordReset, resetPassword };
