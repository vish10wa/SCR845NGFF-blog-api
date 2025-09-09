const Comment = require('../models/commentModel');
const Post = require('../models/postModel');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const APIFeatures = require('../utils/apiFeatures');

exports.setPostUserIds = (req, res, next) => {
  // Allow nested routes
  if (!req.body.post) req.body.post = req.params.postId;
  if (!req.body.author) req.body.author = req.user.id;
  next();
};

exports.getAllComments = catchAsync(async (req, res, next) => {
  let filter = {};
  if (req.params.postId) filter = { post: req.params.postId };

  const features = new APIFeatures(Comment.find(filter), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const comments = await features.query;

  res.status(200).json({
    status: 'success',
    results: comments.length,
    data: {
      comments,
    },
  });
});

exports.getComment = catchAsync(async (req, res, next) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    return next(new AppError('No comment found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      comment,
    },
  });
});

exports.createComment = catchAsync(async (req, res, next) => {
  // 1) Check if post exists
  const post = await Post.findById(req.body.post);
  if (!post) {
    return next(new AppError('No post found with that ID', 404));
  }

  // 2) Create comment
  const newComment = await Comment.create(req.body);

  // 3) Update post's comments count
  await Post.findByIdAndUpdate(req.body.post, { $inc: { commentsCount: 1 } });

  res.status(201).json({
    status: 'success',
    data: {
      comment: newComment,
    },
  });
});

exports.updateComment = catchAsync(async (req, res, next) => {
  // 1) Check if comment exists
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    return next(new AppError('No comment found with that ID', 404));
  }

  // 2) Check if user is the author or admin
  if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new AppError('You do not have permission to update this comment', 403)
    );
  }

  // 3) Update comment
  const updatedComment = await Comment.findByIdAndUpdate(
    req.params.id,
    { 
      content: req.body.content,
      isEdited: true 
    },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({
    status: 'success',
    data: {
      comment: updatedComment,
    },
  });
});

exports.deleteComment = catchAsync(async (req, res, next) => {
  // 1) Check if comment exists
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    return next(new AppError('No comment found with that ID', 404));
  }

  // 2) Check if user is the author, post author, or admin
  const post = await Post.findById(comment.post);
  const isAuthor = comment.author.toString() === req.user.id;
  const isPostAuthor = post && post.author.toString() === req.user.id;
  const isAdmin = req.user.role === 'admin';

  if (!isAuthor && !isPostAuthor && !isAdmin) {
    return next(
      new AppError('You do not have permission to delete this comment', 403)
    );
  }

  // 3) Delete comment
  await Comment.findByIdAndDelete(req.params.id);

  // 4) Update post's comments count
  if (post) {
    await Post.findByIdAndUpdate(post._id, { $inc: { commentsCount: -1 } });
  }

  res.status(204).json({
    status: 'success',
    data: null,
  });
});

exports.toggleLikeComment = catchAsync(async (req, res, next) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    return next(new AppError('No comment found with that ID', 404));
  }

  const userId = req.user.id;
  const likeIndex = comment.likes.indexOf(userId);

  if (likeIndex === -1) {
    // Add like
    comment.likes.push(userId);
  } else {
    // Remove like
    comment.likes.splice(likeIndex, 1);
  }

  await comment.save();

  res.status(200).json({
    status: 'success',
    data: {
      likes: comment.likes.length,
      isLiked: likeIndex === -1,
    },
  });
});
