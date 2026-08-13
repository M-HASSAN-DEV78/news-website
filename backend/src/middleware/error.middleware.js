const ApiError = require('../utils/ApiError');

/**
 * Catches requests to routes that don't exist and forwards a 404 ApiError.
 */
const notFound = (req, res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

/**
 * Normalizes Mongoose/JWT/multer errors into ApiError instances so the
 * final handler always has a consistent shape to work with.
 */
const normalizeError = (err) => {
  if (err instanceof ApiError) return err;

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return ApiError.badRequest('Validation failed', errors);
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0];
    return ApiError.conflict(field ? `${field} already exists` : 'Duplicate value');
  }

  // Mongoose invalid ObjectId
  if (err.name === 'CastError') {
    return ApiError.badRequest(`Invalid value for field: ${err.path}`);
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return ApiError.unauthorized('Invalid token');
  }
  if (err.name === 'TokenExpiredError') {
    return ApiError.unauthorized('Token expired');
  }

  // Multer upload errors
  if (err.name === 'MulterError') {
    return ApiError.badRequest(err.message);
  }

  return ApiError.internal(err.message || 'Something went wrong');
};

/**
 * Final error-handling middleware. Must be registered last, after all routes.
 * Never leaks stack traces outside of development.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const apiError = normalizeError(err);

  if (!apiError.isOperational) {
    console.error('[error] Unexpected error:', err);
  }

  const response = {
    success: false,
    statusCode: apiError.statusCode,
    message: apiError.message,
  };

  if (apiError.errors?.length) {
    response.errors = apiError.errors;
  }

  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  res.status(apiError.statusCode).json(response);
};

module.exports = { notFound, errorHandler };
