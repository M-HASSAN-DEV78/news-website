const express = require('express');
const categoryController = require('../controllers/category.controller');
const { protect, attachUserIfPresent } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const { createCategoryRules, updateCategoryRules } = require('../validators/category.validator');
const { mongoIdParamRules } = require('../validators/article.validator');

const router = express.Router();

const EDITORS = ['superAdmin', 'editor'];

router.get('/', attachUserIfPresent, categoryController.getCategories);
router.get('/:slug', categoryController.getCategoryBySlug);

router.post('/', protect, authorize(...EDITORS), createCategoryRules, validate, categoryController.createCategory);
router.patch(
  '/:id',
  protect,
  authorize(...EDITORS),
  updateCategoryRules,
  validate,
  categoryController.updateCategory
);
router.delete(
  '/:id',
  protect,
  authorize(...EDITORS),
  mongoIdParamRules('id'),
  validate,
  categoryController.deleteCategory
);

module.exports = router;
