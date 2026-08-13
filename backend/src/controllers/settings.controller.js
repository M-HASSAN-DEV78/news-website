const SiteSettings = require('../models/SiteSettings');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

/**
 * Settings are a singleton document. This helper fetches it, creating
 * the default document on first access so the app never has to worry
 * about a missing settings row.
 */
const getSingleton = async () => {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create({});
  }
  return settings;
};

// GET /api/settings  (public)
const getSettings = asyncHandler(async (req, res) => {
  const settings = await getSingleton();
  new ApiResponse(200, settings, 'Site settings retrieved').send(res);
});

// PATCH /api/settings  (superAdmin only)
const updateSettings = asyncHandler(async (req, res) => {
  const settings = await getSingleton();
  Object.assign(settings, req.body);
  await settings.save();
  new ApiResponse(200, settings, 'Site settings updated').send(res);
});

module.exports = { getSettings, updateSettings };
