const ApiError = require('../utils/ApiError');

/**
 * Restricts a route to the given roles. Must run after `protect`.
 * Usage: router.post('/', protect, authorize('superAdmin', 'editor'), handler)
 */
const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return next(ApiError.unauthorized('You must be logged in to perform this action.'));
  }

  if (!allowedRoles.includes(req.user.role)) {
    return next(ApiError.forbidden('You do not have permission to perform this action.'));
  }

  next();
};

/**
 * Allows the action if the user is superAdmin/editor, OR if the resource
 * belongs to the requesting author. `getOwnerId` extracts the owner's id
 * from the loaded resource (e.g. article.author).
 *
 * Usage: authorizeOwnerOrRoles(['superAdmin', 'editor'], (req) => req.article.author)
 */
const authorizeOwnerOrRoles = (privilegedRoles, getOwnerId) => (req, res, next) => {
  if (!req.user) {
    return next(ApiError.unauthorized('You must be logged in to perform this action.'));
  }

  if (privilegedRoles.includes(req.user.role)) {
    return next();
  }

  const ownerId = getOwnerId(req);
  if (ownerId && ownerId.toString() === req.user._id.toString()) {
    return next();
  }

  return next(ApiError.forbidden('You do not have permission to modify this resource.'));
};

module.exports = { authorize, authorizeOwnerOrRoles };
