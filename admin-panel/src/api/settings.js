import api from "./client";

/**
 * ASSUMPTION: singleton settings resource:
 *   GET /settings          -> { data: Settings }
 *   PUT /settings          -> { data: Settings }
 * Settings shape:
 * {
 *   siteName, logo, favicon,
 *   contact: { email, phone, address },
 *   social: { facebook, twitter, instagram, youtube },
 *   languages: string[],
 *   footerText,
 *   seoDefaults: { metaTitle, metaDescription }
 * }
 */
export const settingsApi = {
  get: () => api.get("/settings").then((r) => r.data),
  update: (payload) => api.patch("/settings", payload).then((r) => r.data),
};
