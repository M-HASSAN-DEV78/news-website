const crypto = require('crypto');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const { getPagination, buildMeta } = require('../utils/paginate');

// GET /api/users  (superAdmin only)
const getUsers = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query, 20, 100);

  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.q) {
    filter.$or = [
      { name: { $regex: req.query.q, $options: 'i' } },
      { email: { $regex: req.query.q, $options: 'i' } },
    ];
  }

  const [items, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);

  new ApiResponse(200, items, 'Users retrieved', buildMeta(total, page, limit)).send(res);
});

// GET /api/users/:id
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw ApiError.notFound('User not found');
  new ApiResponse(200, user, 'User retrieved').send(res);
});

// POST /api/users  (superAdmin only — create editor/author accounts)
const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, avatar } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) throw ApiError.conflict('A user with this email already exists');

  const user = new User({ name, email, role, avatar });
  user.password = password;
  await user.save();

  new ApiResponse(201, user, 'User created').send(res);
});

// PATCH /api/users/:id
const updateUser = asyncHandler(async (req, res) => {
  const disallowed = ['password', 'passwordHash', 'email'];
  disallowed.forEach((field) => delete req.body[field]);

  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!user) throw ApiError.notFound('User not found');

  new ApiResponse(200, user, 'User updated').send(res);
});

// PATCH /api/users/:id/deactivate
const deactivateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!user) throw ApiError.notFound('User not found');
  new ApiResponse(200, user, 'User deactivated').send(res);
});

// PATCH /api/users/:id/activate
const activateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: true }, { new: true });
  if (!user) throw ApiError.notFound('User not found');
  new ApiResponse(200, user, 'User activated').send(res);
});

// POST /api/users/:id/reset-password
const resetPassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw ApiError.notFound('User not found');

  const tempPassword = crypto.randomBytes(8).toString('hex');
  user.password = tempPassword;
  await user.save();

  new ApiResponse(200, { tempPassword }, 'Password reset successfully').send(res);
});

// DELETE /api/users/:id
const deleteUser = asyncHandler(async (req, res) => {
  if (req.params.id === req.user._id.toString()) {
    throw ApiError.badRequest('You cannot delete your own account');
  }
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw ApiError.notFound('User not found');
  new ApiResponse(200, null, 'User deleted').send(res);
});

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deactivateUser,
  activateUser,
  resetPassword,
  deleteUser,
};
