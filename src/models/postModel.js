const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A post must have a title'],
      trim: true,
      minlength: [5, 'A post title must be at least 5 characters'],
      maxlength: [200, 'A post title must be less than 200 characters'],
    },
    content: {
      type: String,
      required: [true, 'A post must have content'],
      minlength: [10, 'A post must be at least 10 characters'],
    },
    author: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'A post must belong to an author'],
    },
    tags: {
      type: [String],
      validate: {
        validator: function (val) {
          return val.length <= 10; // Maximum 10 tags
        },
        message: 'A post can have maximum of 10 tags',
      },
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    slug: String,
    featuredImage: String,
    readTime: Number,
    likes: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
      },
    ],
    viewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual populate
postSchema.virtual('comments', {
  ref: 'Comment',
  foreignField: 'post',
  localField: '_id',
});

// Indexes for better query performance
postSchema.index({ title: 'text', content: 'text' });
postSchema.index({ author: 1 });
postSchema.index({ status: 1 });
postSchema.index({ createdAt: -1 });

// Document middleware
postSchema.pre('save', function (next) {
  // Calculate read time (roughly 200 words per minute)
  const wordCount = this.content ? this.content.split(/\s+/).length : 0;
  this.readTime = Math.ceil(wordCount / 200);
  next();
});

// Query middleware
postSchema.pre(/^find/, function (next) {
  this.populate({
    path: 'author',
    select: 'username email',
  });
  next();
});

// Static methods
postSchema.statics.calcStats = async function (authorId) {
  const stats = await this.aggregate([
    {
      $match: { author: authorId },
    },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
  ]);

  return stats;
};

// Update user's post count after saving a post
postSchema.post('save', async function () {
  const User = mongoose.model('User');
  const stats = await this.constructor.calcStats(this.author);
  
  await User.findByIdAndUpdate(this.author, {
    postStats: stats.reduce((acc, stat) => {
      acc[stat._id] = stat.count;
      return acc;
    }, { total: stats.reduce((sum, stat) => sum + stat.count, 0) })
  });
});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
