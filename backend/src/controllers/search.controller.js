const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const articleService = require('../services/article.service');

// GET /api/search?q=keyword
const searchArticles = asyncHandler(async (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) throw ApiError.badRequest('Search query "q" is required');

  const { items, meta } = await articleService.search(q, req.query);
  new ApiResponse(200, items, `Search results for "${q}"`, meta).send(res);
});

module.exports = { searchArticles };
