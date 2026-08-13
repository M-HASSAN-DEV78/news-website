import api from "./client";

/**
 * ASSUMPTION: Multer-backed upload endpoint:
 *   POST /uploads          multipart/form-data, field name "image"
 *                           -> { data: { url, filename, _id } }
 *   GET  /uploads?page=&limit=  -> { data: MediaItem[], total }
 *   DELETE /uploads/:id     -> { message }
 * If the real field name differs (e.g. "file"), change it only here.
 */
export const uploadsApi = {
  upload: (file, onProgress) => {
    const form = new FormData();
    form.append("image", file);
    return api
      .post("/uploads", form, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (evt) => {
          if (onProgress && evt.total) {
            onProgress(Math.round((evt.loaded * 100) / evt.total));
          }
        },
      })
      .then((r) => r.data);
  },
  list: (params = {}) =>
    api.get("/uploads", { params }).then((r) => ({
      data: (r.data?.data || []).map((item) => ({
        _id: item.filename,
        ...item,
      })),
    })),
  remove: (id) => api.delete(`/uploads/${id}`).then((r) => r.data),
};
