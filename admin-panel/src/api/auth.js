import api from "./client";

/**
 * ASSUMPTION: standard auth REST surface from the Phase 2 backend:
 *   POST /auth/login          { email, password }        -> { token, user }
 *   POST /auth/logout         (optional, best-effort)
 *   GET  /auth/me                                          -> { user }
 *   POST /auth/change-password { currentPassword, newPassword }
 *   POST /auth/forgot-password { email }
 *   POST /auth/reset-password  { token, password }
 * `user` is assumed to include: _id, name, email, role (superAdmin|editor|author),
 * avatar, isActive.
 * Adjust field names here in one place if the real backend differs.
 */
export const authApi = {
  login: (email, password) =>
    api.post("/auth/login", { email, password }).then((r) => r.data),

  logout: () => api.post("/auth/logout").catch(() => null),

  me: () => api.get("/auth/me").then((r) => r.data),

  changePassword: (currentPassword, newPassword) =>
    api
      .post("/auth/change-password", { currentPassword, newPassword })
      .then((r) => r.data),

  forgotPassword: (email) =>
    api.post("/auth/forgot-password", { email }).then((r) => r.data),

  resetPassword: (token, password) =>
    api.post("/auth/reset-password", { token, password }).then((r) => r.data),
};
