import api from "./client";

/**
 * ASSUMPTION: RESTful users resource, superAdmin only:
 *   GET    /users?role=&status=&search=  -> { data: User[] }
 *   POST   /users                        -> { data: User }
 *   PUT    /users/:id                    -> { data: User }
 *   DELETE /users/:id                    -> { message }
 *   PATCH  /users/:id/status             { isActive: boolean }
 *   POST   /users/:id/reset-password     -> { tempPassword? } | { message }
 * User shape: { _id, name, email, role, isActive, avatar, createdAt }
 */
export const usersApi = {
  list: (params = {}) => api.get("/users", { params }).then((r) => r.data),
  create: (payload) => api.post("/users", payload).then((r) => r.data),
  update: (id, payload) => api.put(`/users/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/users/${id}`).then((r) => r.data),
  setActive: (id, isActive) =>
    api.patch(`/users/${id}/${isActive ? 'activate' : 'deactivate'}`).then((r) => r.data),
  resetPassword: (id) => api.post(`/users/${id}/reset-password`).then((r) => r.data),
};
