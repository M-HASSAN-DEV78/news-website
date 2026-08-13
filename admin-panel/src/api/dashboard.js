import api from "./client";

/**
 * ASSUMPTION: convenience aggregate endpoint. Many Express APIs don't ship
 * this out of the box, so we call it with a graceful fallback: if
 * GET /dashboard/stats (404s), the dashboard page instead derives counts
 * client-side from /articles, /categories and /users list responses.
 * Preferred shape if implemented on the backend:
 * {
 *   totalArticles, published, drafts, breaking, featured, trending,
 *   categories, authors, editors, totalUsers,
 *   recentArticles: Article[], recentActivity: { _id, message, at }[]
 * }
 */
export const dashboardApi = {
  stats: () => api.get("/dashboard/stats").then((r) => r.data),
};
