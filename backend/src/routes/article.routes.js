const express = require('express');
const articleController = require('../controllers/article.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const {
  createArticleRules,
  updateArticleRules,
  mongoIdParamRules,
} = require('../validators/article.validator');

const router = express.Router();

const EDITORS = ['superAdmin', 'editor'];
const ALL_STAFF = ['superAdmin', 'editor', 'author'];

// ---------- Admin routes (must be declared before the public /:slug route) ----------
router.get('/admin/all', protect, authorize(...ALL_STAFF), articleController.getAllArticlesAdmin);
router.get(
  '/admin/:id',
  protect,
  authorize(...ALL_STAFF),
  mongoIdParamRules('id'),
  validate,
  articleController.getArticleByIdAdmin
);

router.post(
  '/',
  protect,
  authorize(...ALL_STAFF),
  createArticleRules,
  validate,
  articleController.createArticle
);

router.patch(
  '/:id',
  protect,
  authorize(...ALL_STAFF),
  updateArticleRules,
  validate,
  articleController.updateArticle
);

router.delete(
  '/:id',
  protect,
  authorize(...ALL_STAFF),
  mongoIdParamRules('id'),
  validate,
  articleController.deleteArticle
);

router.patch(
  '/:id/publish',
  protect,
  authorize(...ALL_STAFF),
  mongoIdParamRules('id'),
  validate,
  articleController.publishArticle
);
router.patch(
  '/:id/draft',
  protect,
  authorize(...ALL_STAFF),
  mongoIdParamRules('id'),
  validate,
  articleController.saveAsDraft
);
router.patch(
  '/:id/feature',
  protect,
  authorize(...EDITORS),
  mongoIdParamRules('id'),
  validate,
  articleController.toggleFeatured
);
router.patch(
  '/:id/breaking',
  protect,
  authorize(...EDITORS),
  mongoIdParamRules('id'),
  validate,
  articleController.toggleBreaking
);
router.patch(
  '/:id/trending',
  protect,
  authorize(...EDITORS),
  mongoIdParamRules('id'),
  validate,
  articleController.toggleTrending
);

// ---------- Public routes ----------
router.get('/', articleController.getPublishedArticles);
router.get('/latest', articleController.getLatest);
router.get('/featured', articleController.getFeatured);
router.get('/trending', articleController.getTrending);
router.get('/breaking', articleController.getBreaking);
router.get('/category/:slug', articleController.getByCategory);
router.patch('/:slug/views', articleController.incrementViews);
router.get('/:slug', articleController.getBySlug);

module.exports = router;
