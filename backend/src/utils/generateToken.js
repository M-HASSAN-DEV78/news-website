const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

/**
 * Signs a JWT access token carrying the user's id and role.
 */
const generateAccessToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

/**
 * Generates a random, URL-safe token plus its SHA-256 hash.
 * The raw token is emailed/returned to the user; only the hash is stored,
 * mirroring how password-reset tokens should be handled.
 */
const generateRandomToken = () => {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  return { rawToken, hashedToken };
};

module.exports = { generateAccessToken, generateRandomToken };
