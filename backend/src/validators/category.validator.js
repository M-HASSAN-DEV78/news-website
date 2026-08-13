const { body, param } = require('express-validator');

const createCategoryRules = [
  body('name').trim().notEmpty().withMessage('Category name is required').isLength({ max: 60 }),
  body('description').optional().trim().isLength({ max: 500 }),
  body('icon').optional().isString(),
  body('isVisible').optional().isBoolean(),
];

const updateCategoryRules = [
  param('id').isMongoId().withMessage('Invalid category id'),
  body('name').optional().trim().isLength({ max: 60 }),
  body('description').optional().trim().isLength({ max: 500 }),
  body('isVisible').optional().isBoolean(),
];

module.exports = { createCategoryRules, updateCategoryRules };
