import api from "./client";

/**
 * ASSUMPTION: RESTful articles resource:
 *   GET    /articles?page=&limit=&search=&category=&status=&author=&lang=
 *          -> { data: Article[], total, page, pages }
 *   GET    /articles/:id                 -> { data: Article }
 *   POST   /articles                     -> { data: Article }
 *   PUT    /articles/:id                 -> { data: Article }
 *   DELETE /articles/:id                 -> { message }
 *   PATCH  /articles/:id/status          { status: 'published'|'draft' }
 *   PATCH  /articles/:id/flags           { isFeatured?, isBreaking?, isTrending? }
 *
 * Article shape assumed:
 * {
 *   _id, slug,
 *   title: { en, ur }, excerpt: { en, ur }, content: { en, ur },
 *   category: { _id, name } | categoryId,
 *   author: { _id, name } | authorId,
 *   tags: string[], featuredImage: string (URL),
 *   seo: { metaTitle, metaDescription },
 *   readTime: number,
 *   status: 'draft' | 'published',
 *   isFeatured, isBreaking, isTrending: boolean,
 *   publishDate, createdAt, updatedAt
 * }
 * If the live backend uses flat `titleEn/titleUr` instead of nested
 * objects, adjust only the mapping in ArticleForm — the rest of the app
 * treats `title`/`excerpt`/`content` as { en, ur } objects.
 */
export const articlesApi = {
  list: (params = {}) => api.get("/articles/admin/all", { params }).then((r) => r.data),
  get: (id) => api.get(`/articles/admin/${id}`).then((r) => r.data),
  create: (payload) => api.post("/articles", payload).then((r) => r.data),
  update: (id, payload) => api.put(`/articles/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/articles/${id}`).then((r) => r.data),
  setStatus: (id, status) => {
    if (status === "published") return api.patch(`/articles/${id}/publish`).then((r) => r.data);
    if (status === "draft") return api.patch(`/articles/${id}/draft`).then((r) => r.data);
    return Promise.reject({ message: `Unsupported status: ${status}` });
  },
  setFlags: (id, flags) => {
    const requests = [];
    if (flags.hasOwnProperty("isFeatured")) {
      requests.push(api.patch(`/articles/${id}/feature`, { isFeatured: flags.isFeatured }));
    }
    if (flags.hasOwnProperty("isBreaking")) {
      requests.push(api.patch(`/articles/${id}/breaking`, { isBreaking: flags.isBreaking }));
    }
    if (flags.hasOwnProperty("isTrending")) {
      requests.push(api.patch(`/articles/${id}/trending`, { isTrending: flags.isTrending }));
    }
    return Promise.all(requests).then((responses) => responses.map((r) => r.data));
  },
};
