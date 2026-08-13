const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const authService = require('../services/auth.service');
const { sendPasswordResetEmail } = require('../services/email.service');
const { JWT_COOKIE_EXPIRES_IN, CLIENT_URL, NODE_ENV } = require('../config/env');

const cookieOptions = {
  httpOnly: true,
  secure: NODE_ENV === 'production',
  sameSite: 'lax',
  expires: new Date(Date.now() + JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000),
};

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { token, user } = await authService.login(email, password);

  res.cookie('token', token, cookieOptions);
  new ApiResponse(200, { token, user }, 'Login successful').send(res);
});

// POST /api/auth/logout
const logout = asyncHandler(async (req, res) => {
  res.clearCookie('token');
  new ApiResponse(200, null, 'Logged out successfully').send(res);
});

// POST /api/auth/change-password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const { token, user } = await authService.changePassword(req.user._id, currentPassword, newPassword);

  res.cookie('token', token, cookieOptions);
  new ApiResponse(200, { token, user }, 'Password changed successfully').send(res);
});

// POST /api/auth/forgot-password
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const result = await authService.requestPasswordReset(email);

  if (result) {
    await sendPasswordResetEmail(result.user, result.rawToken, CLIENT_URL);
  }

  // Always respond the same way to avoid revealing which emails exist.
  new ApiResponse(
    200,
    null,
    'If an account with that email exists, a password reset link has been sent.'
  ).send(res);
});

// POST /api/auth/reset-password
const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;
  const { token: authToken, user } = await authService.resetPassword(token, newPassword);

  res.cookie('token', authToken, cookieOptions);
  new ApiResponse(200, { token: authToken, user }, 'Password has been reset successfully').send(res);
});

// GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  new ApiResponse(200, req.user, 'Current user retrieved').send(res);
});

module.exports = { login, logout, changePassword, forgotPassword, resetPassword, getMe };
