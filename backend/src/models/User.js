const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const ROLES = ['superAdmin', 'editor', 'author'];

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password is required'],
      select: false, // never returned by default
    },
    role: {
      type: String,
      enum: ROLES,
      default: 'author',
    },
    avatar: {
      type: String,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    passwordResetTokenHash: {
      type: String,
      select: false,
    },
    passwordResetExpires: {
      type: Date,
      select: false,
    },
    passwordChangedAt: {
      type: Date,
      select: false,
    },
  },
  { timestamps: true }
);

// Virtual field name used by input payloads; never persisted directly.
userSchema.virtual('password').set(function setPassword(value) {
  this._password = value;
});

// IMPORTANT: this must be pre('validate'), not pre('save'). Mongoose runs
// schema validation (which enforces passwordHash as required) BEFORE any
// pre('save') hooks fire. Hashing here guarantees passwordHash exists by
// the time validation runs.
userSchema.pre('validate', async function hashPassword(next) {
  if (this._password) {
    const salt = await bcrypt.genSalt(12);
    this.passwordHash = await bcrypt.hash(this._password, salt);
    if (!this.isNew) {
      this.passwordChangedAt = new Date(Date.now() - 1000);
    }
  }
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.passwordHash);
};

userSchema.methods.toJSON = function toJSON() {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.passwordResetTokenHash;
  delete obj.passwordResetExpires;
  delete obj.passwordChangedAt;
  delete obj.__v;
  return obj;
};

userSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('User', userSchema);
module.exports.ROLES = ROLES;
