const mongoose = require('mongoose');

/**
 * Singleton-style settings document. Designed loosely so new settings
 * groups (e.g. SEO, ads, newsletter) can be added without migrations.
 */
const siteSettingsSchema = new mongoose.Schema(
  {
    websiteTitle: {
      type: String,
      default: 'News Platform',
    },
    tagline: {
      type: String,
      default: '',
    },
    logo: {
      type: String,
      default: '',
    },
    favicon: {
      type: String,
      default: '',
    },
    socialLinks: {
      facebook: { type: String, default: '' },
      twitter: { type: String, default: '' },
      instagram: { type: String, default: '' },
      youtube: { type: String, default: '' },
      whatsapp: { type: String, default: '' },
    },
    contactInfo: {
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      address: { type: String, default: '' },
    },
    languageOptions: {
      defaultLanguage: { type: String, default: 'en' },
      supportedLanguages: { type: [String], default: ['en', 'ur'] },
    },
    // Open-ended bucket for future settings that don't yet deserve
    // a dedicated field — keeps the schema forward-compatible.
    extra: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
