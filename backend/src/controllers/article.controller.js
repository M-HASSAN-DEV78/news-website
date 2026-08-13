const Article = require('../models/Article');
const Category = require('../models/Category');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const articleService = require('../services/article.service');
const { getPagination, buildMeta } = require('../utils/paginate');

const populateOpts = [
  { path: 'category', select: 'name slug' },
  { path: 'author', select: 'name avatar' },
];

// ---------- PUBLIC READ ENDPOINTS ----------

// GET /api/articles  (published, paginated, optional category/tag filters)
const getPublishedArticles = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.tag) filter.tags = req.query.tag.toLowerCase();

  const { items, meta } = await articleService.listPublished(filter, req.query);
  new ApiResponse(200, items, 'Articles retrieved', meta).send(res);
});

// GET /api/articles/latest
const getLatest = asyncHandler(async (req, res) => {
  const { items, meta } = await articleService.listPublished({}, req.query, {
    sort: { publishedAt: -1 },
  });
  new ApiResponse(200, items, 'Latest articles retrieved', meta).send(res);
});

// GET /api/articles/featured
const getFeatured = asyncHandler(async (req, res) => {
  const { items, meta } = await articleService.listPublished({ isFeatured: true }, req.query);
  new ApiResponse(200, items, 'Featured articles retrieved', meta).send(res);
});

// GET /api/articles/trending
const getTrending = asyncHandler(async (req, res) => {
  const { items, meta } = await articleService.listPublished({ isTrending: true }, req.query, {
    sort: { views: -1, publishedAt: -1 },
  });
  new ApiResponse(200, items, 'Trending articles retrieved', meta).send(res);
});

// GET /api/articles/breaking
const getBreaking = asyncHandler(async (req, res) => {
  const { items, meta } = await articleService.listPublished({ isBreaking: true }, req.query);
  new ApiResponse(200, items, 'Breaking news retrieved', meta).send(res);
});

// GET /api/articles/category/:slug
const getByCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug });
  if (!category) throw ApiError.notFound('Category not found');

  const { items, meta } = await articleService.listPublished({ category: category._id }, req.query);
  new ApiResponse(200, items, `Articles in "${category.name}" retrieved`, meta).send(res);
});

// GET /api/articles/:slug
const getBySlug = asyncHandler(async (req, res) => {
  const article = await Article.findOne({ slug: req.params.slug, publishStatus: 'published' }).populate(
    populateOpts
  );
  if (!article) throw ApiError.notFound('Article not found');
  new ApiResponse(200, article, 'Article retrieved').send(res);
});

// PATCH /api/articles/:slug/views  (increment view count)
const incrementViews = asyncHandler(async (req, res) => {
  const article = await Article.findOneAndUpdate(
    { slug: req.params.slug, publishStatus: 'published' },
    { $inc: { views: 1 } },
    { new: true }
  ).select('views slug');
  if (!article) throw ApiError.notFound('Article not found');
  new ApiResponse(200, { views: article.views }, 'View recorded').send(res);
});

// ---------- ADMIN ENDPOINTS ----------

// GET /api/articles/admin/all  (all statuses, role-scoped, paginated)
const getAllArticlesAdmin = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query, 20, 100);

  const filter = {};
  if (req.query.status) filter.publishStatus = req.query.status;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.search) filter.$text = { $search: req.query.search };

  // Authors only see their own articles; editors/superAdmin see everything.
  if (req.user.role === 'author') {
    filter.author = req.user._id;
  }

  const [items, total] = await Promise.all([
    Article.find(filter)
      .populate(populateOpts)
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit),
    Article.countDocuments(filter),
  ]);

  new ApiResponse(200, items, 'Articles retrieved', buildMeta(total, page, limit)).send(res);
});

// GET /api/articles/admin/:id
const getArticleByIdAdmin = asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id).populate(populateOpts);
  if (!article) throw ApiError.notFound('Article not found');

  if (req.user.role === 'author' && article.author._id.toString() !== req.user._id.toString()) {
    throw ApiError.forbidden('You do not have permission to view this article');
  }

  new ApiResponse(200, article, 'Article retrieved').send(res);
});

// POST /api/articles
const createArticle = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.body.category);
  if (!category) throw ApiError.badRequest('Category does not exist');

  const article = await Article.create({ ...req.body, author: req.user._id });
  await article.populate(populateOpts);

  new ApiResponse(201, article, 'Article created').send(res);
});

// PATCH /api/articles/:id
const updateArticle = asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) throw ApiError.notFound('Article not found');

  if (req.user.role === 'author' && article.author.toString() !== req.user._id.toString()) {
    throw ApiError.forbidden('You do not have permission to edit this article');
  }

  // Authors may not self-promote to featured/breaking/trending or bypass draft review.
  if (req.user.role === 'author') {
    delete req.body.isFeatured;
    delete req.body.isBreaking;
    delete req.body.isTrending;
  }

  Object.assign(article, req.body);
  await article.save();
  await article.populate(populateOpts);

  new ApiResponse(200, article, 'Article updated').send(res);
});

// DELETE /api/articles/:id
const deleteArticle = asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) throw ApiError.notFound('Article not found');

  if (req.user.role === 'author' && article.author.toString() !== req.user._id.toString()) {
    throw ApiError.forbidden('You do not have permission to delete this article');
  }

  await article.deleteOne();
  new ApiResponse(200, null, 'Article deleted').send(res);
});

/**
 * Generic status/flag toggler shared by publish, draft, feature, breaking,
 * and trending endpoints below — keeps each route handler tiny.
 */
const setArticleFields = (fields) =>
  asyncHandler(async (req, res) => {
    const article = await Article.findById(req.params.id);
    if (!article) throw ApiError.notFound('Article not found');

    if (req.user.role === 'author' && article.author.toString() !== req.user._id.toString()) {
      throw ApiError.forbidden('You do not have permission to modify this article');
    }

    Object.assign(article, typeof fields === 'function' ? fields(req) : fields);
    await article.save();
    await article.populate(populateOpts);

    new ApiResponse(200, article, 'Article updated').send(res);
  });

// PATCH /api/articles/:id/publish
const publishArticle = setArticleFields({ publishStatus: 'published' });

// PATCH /api/articles/:id/draft
const saveAsDraft = setArticleFields({ publishStatus: 'draft' });

// PATCH /api/articles/:id/feature
const toggleFeatured = setArticleFields((req) => ({
  isFeatured: req.body.isFeatured ?? true,
}));

// PATCH /api/articles/:id/breaking
const toggleBreaking = setArticleFields((req) => ({
  isBreaking: req.body.isBreaking ?? true,
}));

// PATCH /api/articles/:id/trending
const toggleTrending = setArticleFields((req) => ({
  isTrending: req.body.isTrending ?? true,
}));

module.exports = {
  getPublishedArticles,
  getLatest,
  getFeatured,
  getTrending,
  getBreaking,
  getByCategory,
  getBySlug,
  incrementViews,
  getAllArticlesAdmin,
  getArticleByIdAdmin,
  createArticle,
  updateArticle,
  deleteArticle,
  publishArticle,
  saveAsDraft,
  toggleFeatured,
  toggleBreaking,
  toggleTrending,
};
