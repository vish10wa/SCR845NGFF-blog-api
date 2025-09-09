const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true, 'A comment must have content'],
      trim: true,
      minlength: [1, 'A comment must be at least 1 character'],
      maxlength: [500, 'A comment must be less than 500 characters'],
    },
    post: {
      type: mongoose.Schema.ObjectId,
      ref: 'Post',
      required: [true, 'A comment must belong to a post'],
    },
    author: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'A comment must have an author'],
    },
    parentComment: {
      type: mongoose.Schema.ObjectId,
      ref: 'Comment',
      default: null,
    },
    isEdited: {
      type: Boolean,
      default: false,
    },
    likes: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual populate for replies
commentSchema.virtual('replies', {
  ref: 'Comment',
  foreignField: 'parentComment',
  localField: '_id',
});

// Indexes
commentSchema.index({ post: 1, createdAt: -1 });
commentSchema.index({ author: 1 });
commentSchema.index({ parentComment: 1 });

// Query middleware
commentSchema.pre(/^find/, function (next) {
  this.populate({
    path: 'author',
    select: 'username',
  }).populate({
    path: 'replies',
    select: 'content author createdAt',
    options: { sort: { createdAt: 1 } },
  });
  next();
});

// Document middleware to update post's comment count
commentSchema.post('save', async function (doc) {
  const Post = mongoose.model('Post');
  await Post.findByIdAndUpdate(doc.post, { $inc: { commentCount: 1 } });
});

// Document middleware to update post's comment count when a comment is deleted
commentSchema.post('remove', async function (doc) {
  const Post = mongoose.model('Post');
  await Post.findByIdAndUpdate(doc.post, { $inc: { commentCount: -1 } });
});

const Comment = mongoose.model('Comment', commentSchema);

module.exports = Comment;
