import axios from "axios";

/**
 * ASSUMPTION (documented per project instructions):
 * The backend (Phase 2) is assumed to be mounted at VITE_API_BASE_URL,
 * e.g. http://localhost:5000/api — a standard RESTful Express/Mongoose API.
 * Set the real value in a .env file: VITE_API_BASE_URL=http://localhost:5000/api
 *
 * Auth is assumed to be a Bearer JWT returned as `token` (or `accessToken`)
 * on POST /auth/login, sent back as `Authorization: Bearer <token>`.
 * If the real backend uses an httpOnly cookie session instead, remove the
 * Authorization header logic below and set `withCredentials: true`.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const TOKEN_KEY = "wiredesk_token";
export const TOKEN_STORAGE_KEY = "wiredesk_token_storage"; // "local" | "session"

export function getToken() {
  return (
    localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || null
  );
}

export function setToken(token, remember) {
  clearToken();
  if (!token) return;
  if (remember) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(TOKEN_STORAGE_KEY, "local");
  } else {
    sessionStorage.setItem(TOKEN_KEY, token);
    sessionStorage.setItem(TOKEN_STORAGE_KEY, "session");
  }
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Fired by response interceptor on 401/expired token so AuthContext can
// force a logout + redirect without a circular import.
let onUnauthorized = null;
export function registerUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      clearToken();
      if (onUnauthorized) onUnauthorized();
    }
    return Promise.reject(normalizeError(error));
  }
);

/**
 * ASSUMPTION: error responses are shaped like { message: string } or
 * { error: string }. Adjust `normalizeError` if the real backend differs
 * (e.g. { errors: [{ msg }] } from express-validator).
 */
function normalizeError(error) {
  const data = error?.response?.data;
  const message =
    data?.message ||
    data?.error ||
    (Array.isArray(data?.errors) && data.errors[0]?.msg) ||
    error.message ||
    "Something went wrong. Please try again.";
  return { message, status: error?.response?.status, raw: error };
}

export default api;
