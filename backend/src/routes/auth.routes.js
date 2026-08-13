const express = require('express');
const authController = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { authLimiter } = require('../middleware/rateLimiter.middleware');
const {
  loginRules,
  changePasswordRules,
  forgotPasswordRules,
  resetPasswordRules,
} = require('../validators/auth.validator');

const router = express.Router();

router.post('/login', authLimiter, loginRules, validate, authController.login);
router.post('/logout', authController.logout);
router.post(
  '/change-password',
  protect,
  changePasswordRules,
  validate,
  authController.changePassword
);
router.post(
  '/forgot-password',
  authLimiter,
  forgotPasswordRules,
  validate,
  authController.forgotPassword
);
router.post('/reset-password', authLimiter, resetPasswordRules, validate, authController.resetPassword);
router.get('/me', protect, authController.getMe);

module.exports = router;
