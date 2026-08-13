const Category = require('../models/Category');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');

// GET /api/categories  (public: only visible; admin: all via ?all=true)
const getCategories = asyncHandler(async (req, res) => {
  const includeHidden = req.user && req.query.all === 'true';
  const filter = includeHidden ? {} : { isVisible: true };

  const categories = await Category.find(filter).sort({ name: 1 });
  new ApiResponse(200, categories, 'Categories retrieved').send(res);
});

// GET /api/categories/:slug
const getCategoryBySlug = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug });
  if (!category) throw ApiError.notFound('Category not found');
  new ApiResponse(200, category, 'Category retrieved').send(res);
});

// POST /api/categories
const createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create(req.body);
  new ApiResponse(201, category, 'Category created').send(res);
});

// PATCH /api/categories/:id
const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!category) throw ApiError.notFound('Category not found');
  new ApiResponse(200, category, 'Category updated').send(res);
});

// DELETE /api/categories/:id
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) throw ApiError.notFound('Category not found');
  new ApiResponse(200, null, 'Category deleted').send(res);
});

module.exports = { getCategories, getCategoryBySlug, createCategory, updateCategory, deleteCategory };
