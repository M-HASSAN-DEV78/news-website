const { body, param } = require('express-validator');
const { ROLES } = require('../models/User');

const createUserRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('role').optional().isIn(ROLES).withMessage(`Role must be one of: ${ROLES.join(', ')}`),
];

const updateUserRules = [
  param('id').isMongoId().withMessage('Invalid user id'),
  body('name').optional().trim().notEmpty(),
  body('email').optional().isEmail().normalizeEmail(),
  body('role').optional().isIn(ROLES),
  body('isActive').optional().isBoolean(),
];

module.exports = { createUserRules, updateUserRules };
