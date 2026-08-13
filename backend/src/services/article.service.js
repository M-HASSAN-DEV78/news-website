const Article = require('../models/Article');
const { getPagination, buildMeta } = require('../utils/paginate');

const PUBLIC_LIST_FIELDS =
  'title titleUrdu slug excerpt excerptUrdu category author featuredImage imageAlt tags isBreaking isFeatured isTrending publishedAt views';

/**
 * Shared query builder for public-facing article listings. Always
 * restricts to published articles so drafts never leak publicly.
 */
const listPublished = async (filter, query, { fields = PUBLIC_LIST_FIELDS, sort = { publishedAt: -1 } } = {}) => {
  const { page, limit, skip } = getPagination(query);

  const baseFilter = { publishStatus: 'published', ...filter };

  const [items, total] = await Promise.all([
    Article.find(baseFilter)
      .select(fields)
      .populate('category', 'name slug')
      .populate('author', 'name avatar')
      .sort(sort)
      .skip(skip)
      .limit(limit),
    Article.countDocuments(baseFilter),
  ]);

  return { items, meta: buildMeta(total, page, limit) };
};

const search = async (searchTerm, query) => {
  const { page, limit, skip } = getPagination(query);

  const filter = {
    publishStatus: 'published',
    $or: [
      { title: { $regex: searchTerm, $options: 'i' } },
      { titleUrdu: { $regex: searchTerm, $options: 'i' } },
      { excerpt: { $regex: searchTerm, $options: 'i' } },
      { tags: { $regex: searchTerm, $options: 'i' } },
    ],
  };

  const [items, total] = await Promise.all([
    Article.find(filter)
      .select(PUBLIC_LIST_FIELDS)
      .populate('category', 'name slug')
      .populate('author', 'name avatar')
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit),
    Article.countDocuments(filter),
  ]);

  return { items, meta: buildMeta(total, page, limit) };
};

module.exports = { listPublished, search, PUBLIC_LIST_FIELDS };
