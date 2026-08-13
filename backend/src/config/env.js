/**
 * Centralized, validated access to environment variables.
 * Import this instead of reading process.env directly throughout the app.
 */
require('dotenv').config();

const required = ['MONGO_URI', 'JWT_SECRET'];

const missing = required.filter((key) => !process.env[key]);
if (missing.length > 0 && process.env.NODE_ENV !== 'test') {
  console.warn(
    `[env] Warning: missing recommended environment variables: ${missing.join(', ')}. ` +
      'Copy .env.example to .env and fill in real values.'
  );
}

const parseClientUrl = (value) => {
  if (!value) return value;
  const origins = value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  return origins.length <= 1 ? origins[0] : origins;
};

const rawClientUrl = process.env.CLIENT_URL || 'http://localhost:3000';

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT, 10) || 5000,
  CLIENT_URL: parseClientUrl(rawClientUrl),

  MONGO_URI: process.env.MONGO_URI,

  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  JWT_COOKIE_EXPIRES_IN: parseInt(process.env.JWT_COOKIE_EXPIRES_IN, 10) || 7,

  RESET_TOKEN_EXPIRES_MINUTES: parseInt(process.env.RESET_TOKEN_EXPIRES_MINUTES, 10) || 30,

  RATE_LIMIT_WINDOW_MINUTES: parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES, 10) || 15,
  RATE_LIMIT_MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 200,

  UPLOAD_PROVIDER: process.env.UPLOAD_PROVIDER || 'local',
  MAX_UPLOAD_SIZE_MB: parseInt(process.env.MAX_UPLOAD_SIZE_MB, 10) || 5,
  UPLOAD_DIR: process.env.UPLOAD_DIR || 'src/uploads',

  SEED_SUPERADMIN_NAME: process.env.SEED_SUPERADMIN_NAME || 'Super Admin',
  SEED_SUPERADMIN_EMAIL: process.env.SEED_SUPERADMIN_EMAIL || 'admin@example.com',
  SEED_SUPERADMIN_PASSWORD: process.env.SEED_SUPERADMIN_PASSWORD || 'ChangeMe123!',
};
