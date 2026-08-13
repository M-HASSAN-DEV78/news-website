import api from "./client";

/**
 * ASSUMPTION: RESTful categories resource:
 *   GET    /categories                  -> { data: Category[] }
 *   POST   /categories                  -> { data: Category }
 *   PUT    /categories/:id              -> { data: Category }
 *   DELETE /categories/:id              -> { message }
 *   PATCH  /categories/:id/visibility   { isHidden: boolean }
 * Category shape: { _id, name: { en, ur }, slug, isHidden, articleCount }
 */
export const categoriesApi = {
  list: () => api.get("/categories", { params: { all: true } }).then((r) => r.data),
  create: (payload) => api.post("/categories", payload).then((r) => r.data),
  update: (id, payload) => api.put(`/categories/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/categories/${id}`).then((r) => r.data),
  setVisibility: (id, isVisible) =>
    api.patch(`/categories/${id}`, { isVisible }).then((r) => r.data),
};
