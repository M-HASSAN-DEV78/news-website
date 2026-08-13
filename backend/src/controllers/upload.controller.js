const fs = require('fs');
const path = require('path');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const { buildFileUrl, deleteLocalFile, absoluteUploadDir } = require('../services/upload.service');

// POST /api/uploads  (multipart/form-data, field name: "image")
const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) throw ApiError.badRequest('No image file was provided');

  const url = buildFileUrl(req, req.file.filename);

  new ApiResponse(
    201,
    { url, filename: req.file.filename, size: req.file.size, mimetype: req.file.mimetype },
    'Image uploaded successfully'
  ).send(res);
});

// GET /api/uploads
const listImages = asyncHandler(async (req, res) => {
  const files = fs.readdirSync(absoluteUploadDir);
  const items = files.map((filename) => {
    const filePath = path.join(absoluteUploadDir, filename);
    const stat = fs.statSync(filePath);
    return {
      filename,
      url: buildFileUrl(req, filename),
      size: stat.size,
      uploadedAt: stat.birthtime || stat.ctime,
    };
  });

  new ApiResponse(200, items, 'Uploads retrieved').send(res);
});

// DELETE /api/uploads/:filename
const deleteImage = asyncHandler(async (req, res) => {
  deleteLocalFile(req.params.filename);
  new ApiResponse(200, null, 'Image deleted').send(res);
});

module.exports = { uploadImage, listImages, deleteImage };
