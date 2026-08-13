const slugifyLib = require('slugify');

/**
 * Generates a URL-safe slug. Falls back to a timestamp suffix if the
 * source string produces an empty slug (e.g. Urdu-only titles).
 */
const toSlug = (text, { unique = false } = {}) => {
  let slug = slugifyLib(text || '', { lower: true, strict: true, trim: true });

  if (!slug) {
    slug = `article-${Date.now()}`;
  }

  if (unique) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  return slug;
};

module.exports = toSlug;
