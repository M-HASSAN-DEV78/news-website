import { apiRequest, resolveMediaUrl } from './apiClient';

function normalizeArticle(article) {
  if (!article) return null;

  const categorySlug = article.category?.slug || article.category || '';

  return {
    ...article,
    id: article._id || article.id,
    slug: article.slug,
    title: article.title || '',
    titleUrdu: article.titleUrdu || '',
    excerpt: article.excerpt || '',
    excerptUrdu: article.excerptUrdu || '',
    content: article.content ? (Array.isArray(article.content) ? article.content : [article.content]) : [],
    contentUrdu: article.contentUrdu ? (Array.isArray(article.contentUrdu) ? article.contentUrdu : [article.contentUrdu]) : [],
    category: categorySlug,
    author: article.author?.name || article.author || '',
    authorBio: article.author?.bio || article.authorBio || '',
    authorBioUrdu: article.authorBioUrdu || '',
    image: resolveMediaUrl(article.featuredImage || article.image || ''),
    imageAlt: article.imageAlt || article.title || '',
    imageCaption: article.imageCaption || '',
    imageCaptionUrdu: article.imageCaptionUrdu || '',
    publishedAt: article.publishedAt || article.createdAt || null,
    updatedAt: article.updatedAt || article.publishedAt || article.createdAt || null,
    tags: article.tags || [],
    isBreaking: Boolean(article.isBreaking),
    isFeatured: Boolean(article.isFeatured),
    isTrending: Boolean(article.isTrending),
    views: article.views || 0,
    readMinutes: article.readMinutes || 3,
  };
}

function normalizeCategory(category) {
  return {
    ...category,
    slug: category.slug,
    en: category.name || category.en || '',
    ur: category.nameUrdu || category.ur || category.name || '',
  };
}

function extractPayload(response) {
  if (!response) return [];
  if (Array.isArray(response)) return response;
  if (Array.isArray(response.data)) return response.data;
  if (response.data && Array.isArray(response.data)) return response.data;
  if (Array.isArray(response?.data?.data)) return response.data.data;
  return response.data || [];
}

function extractSinglePayload(response) {
  if (!response) return null;
  if (response.data && typeof response.data === 'object' && !Array.isArray(response.data)) {
    return response.data;
  }
  return response;
}

// GET /api/articles
export async function fetchArticles() {
  try {
    const response = await apiRequest('/articles');
    const items = extractPayload(response).map(normalizeArticle);
    return items;
  } catch {
    return [];
  }
}

// GET /api/articles/:slug
export async function fetchArticleBySlug(slug) {
  try {
    const response = await apiRequest(`/articles/${slug}`);
    return normalizeArticle(extractSinglePayload(response));
  } catch {
    return null;
  }
}

// GET /api/categories
export async function fetchCategories() {
  try {
    const response = await apiRequest('/categories');
    const items = extractPayload(response).map(normalizeCategory);
    return items;
  } catch {
    return [];
  }
}

// GET /api/articles/category/:slug
export async function fetchArticlesByCategory(slug) {
  try {
    const response = await apiRequest(`/articles/category/${slug}`);
    const items = extractPayload(response).map(normalizeArticle);
    return items;
  } catch {
    return [];
  }
}

// GET /api/articles/breaking
export async function fetchBreakingNews() {
  try {
    const response = await apiRequest('/articles/breaking');
    const items = extractPayload(response).map(normalizeArticle);
    return items;
  } catch {
    return [];
  }
}

// GET /api/articles/featured
export async function fetchFeaturedArticles() {
  try {
    const response = await apiRequest('/articles/featured');
    const items = extractPayload(response).map(normalizeArticle);
    return items;
  } catch {
    return [];
  }
}

// GET /api/articles/trending
export async function fetchTrendingArticles() {
  try {
    const response = await apiRequest('/articles/trending');
    const items = extractPayload(response).map(normalizeArticle);
    return items;
  } catch {
    return [];
  }
}

// GET /api/articles/latest
export async function fetchLatestArticles(limit) {
  try {
    const response = await apiRequest('/articles/latest', { query: { limit } });
    const items = extractPayload(response).map(normalizeArticle);
    return items;
  } catch {
    return [];
  }
}

// GET /api/articles?sort=popular... (backend doesn't expose popular directly; use trending as a fallback)
export async function fetchPopularArticles(limit) {
  try {
    const response = await apiRequest('/articles/trending', { query: { limit } });
    const items = extractPayload(response).map(normalizeArticle);
    return items.slice(0, limit || items.length);
  } catch {
    return [];
  }
}

// GET /api/articles/:slug/related is not implemented by backend; return category-based results from the current article's category.
export async function fetchRelatedArticles(article, limit) {
  if (!article?.category) return [];
  try {
    const response = await apiRequest('/articles', { query: { category: article.category, limit } });
    const items = extractPayload(response).map(normalizeArticle);
    return items.filter((item) => item.slug !== article.slug).slice(0, limit || 4);
  } catch {
    return [];
  }
}

// GET /api/search?q=:query
export async function fetchSearchResults(query) {
  try {
    const response = await apiRequest('/search', { query: { q: query } });
    const items = extractPayload(response).map(normalizeArticle);
    return items;
  } catch {
    return [];
  }
}

// POST /api/newsletter/subscribe
export async function subscribeToNewsletter(email) {
  return { ok: Boolean(email && email.includes('@')) };
}
