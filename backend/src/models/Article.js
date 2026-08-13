const mongoose = require('mongoose');
const toSlug = require('../utils/slugify');

const PUBLISH_STATUSES = ['draft', 'published', 'archived'];

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 200,
    },
    titleUrdu: {
      type: String,
      trim: true,
      default: '',
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    excerpt: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    excerptUrdu: {
      type: String,
      trim: true,
      default: '',
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    contentUrdu: {
      type: String,
      default: '',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Author is required'],
    },
    featuredImage: {
      type: String,
      default: '',
    },
    imageAlt: {
      type: String,
      default: '',
    },
    tags: {
      type: [String],
      default: [],
      set: (tags) => (Array.isArray(tags) ? tags.map((t) => t.trim().toLowerCase()).filter(Boolean) : []),
    },
    isBreaking: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isTrending: {
      type: Boolean,
      default: false,
    },
    publishStatus: {
      type: String,
      enum: PUBLISH_STATUSES,
      default: 'draft',
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    views: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

// Text index powers /api/search across the fields called out in the spec.
articleSchema.index(
  {
    title: 'text',
    titleUrdu: 'text',
    excerpt: 'text',
    tags: 'text',
  },
  {
    weights: { title: 5, titleUrdu: 5, tags: 3, excerpt: 1 },
    name: 'ArticleSearchIndex',
  }
);

articleSchema.index({ publishStatus: 1, publishedAt: -1 });
articleSchema.index({ category: 1, publishStatus: 1 });
articleSchema.index({ isBreaking: 1 });
articleSchema.index({ isFeatured: 1 });
articleSchema.index({ isTrending: 1 });

articleSchema.pre('validate', function generateSlug(next) {
  if (this.title && (!this.slug || this.isModified('title'))) {
    this.slug = toSlug(this.title, { unique: true });
  }
  next();
});

articleSchema.pre('save', function setPublishedAt(next) {
  if (this.isModified('publishStatus') && this.publishStatus === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

module.exports = mongoose.model('Article', articleSchema);
module.exports.PUBLISH_STATUSES = PUBLISH_STATUSES;
