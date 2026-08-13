const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { UPLOAD_DIR, MAX_UPLOAD_SIZE_MB, UPLOAD_PROVIDER } = require('../config/env');

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const absoluteUploadDir = path.join(process.cwd(), UPLOAD_DIR);
if (!fs.existsSync(absoluteUploadDir)) {
  fs.mkdirSync(absoluteUploadDir, { recursive: true });
}

/**
 * Storage is intentionally abstracted behind this module. Today it writes
 * to local disk; swapping UPLOAD_PROVIDER to "s3"/"cloudinary"/etc. later
 * only requires changing `storage` and `buildFileUrl` below — controllers
 * and routes never need to know where files actually live.
 */
const localStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, absoluteUploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(null, true);
  }
  cb(new Error('Unsupported file type. Only JPEG, PNG, WEBP and GIF images are allowed.'));
};

const upload = multer({
  storage: localStorage,
  limits: { fileSize: MAX_UPLOAD_SIZE_MB * 1024 * 1024 },
  fileFilter,
});

/**
 * Builds a publicly accessible URL for an uploaded file. Centralized so
 * switching providers only requires updating this one function.
 */
const buildFileUrl = (req, filename) => {
  if (UPLOAD_PROVIDER === 'local') {
    return `${req.protocol}://${req.get('host')}/uploads/${filename}`;
  }
  // Placeholder for future providers (S3, Cloudinary, etc.)
  return `/uploads/${filename}`;
};

const deleteLocalFile = (filename) => {
  const filePath = path.join(absoluteUploadDir, filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

module.exports = { upload, buildFileUrl, deleteLocalFile, absoluteUploadDir };
