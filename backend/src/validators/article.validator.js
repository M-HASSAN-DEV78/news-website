const { body, param } = require('express-validator');
const { PUBLISH_STATUSES } = require('../models/Article');

const createArticleRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
  body('titleUrdu').optional().trim(),
  body('excerpt').optional().trim().isLength({ max: 500 }),
  body('excerptUrdu').optional().trim(),
  body('content').notEmpty().withMessage('Content is required'),
  body('contentUrdu').optional(),
  body('category').notEmpty().withMessage('Category is required').isMongoId().withMessage('Invalid category id'),
  body('featuredImage').optional().isString(),
  body('imageAlt').optional().isString(),
  body('tags').optional().isArray().withMessage('Tags must be an array of strings'),
  body('isBreaking').optional().isBoolean(),
  body('isFeatured').optional().isBoolean(),
  body('isTrending').optional().isBoolean(),
  body('publishStatus').optional().isIn(PUBLISH_STATUSES).withMessage(`publishStatus must be one of: ${PUBLISH_STATUSES.join(', ')}`),
];

const updateArticleRules = [
  param('id').isMongoId().withMessage('Invalid article id'),
  body('title').optional().trim().isLength({ max: 200 }),
  body('category').optional().isMongoId().withMessage('Invalid category id'),
  body('tags').optional().isArray(),
  body('publishStatus').optional().isIn(PUBLISH_STATUSES),
];

const mongoIdParamRules = (paramName = 'id') => [
  param(paramName).isMongoId().withMessage(`Invalid ${paramName}`),
];

module.exports = { createArticleRules, updateArticleRules, mongoIdParamRules };
