const Post = require('../models/postModel');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const APIFeatures = require('../utils/apiFeatures');

// Helper function to filter fields
const filterObj = (obj, ...allowedFields) => {
  const newObj = {};
  Object.keys(obj).forEach((el) => {
    if (allowedFields.includes(el)) newObj[el] = obj[el];
  });
  return newObj;
};

exports.getAllPosts = catchAsync(async (req, res, next) => {
  // For nested GET /users/:userId/posts
  let filter = {};
  if (req.params.userId) filter = { author: req.params.userId };
  if (req.query.status) filter.status = req.query.status;

  // Execute query
  const features = new APIFeatures(Post.find(filter), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const posts = await features.query;

  // SEND RESPONSE
  res.status(200).json({
    status: 'success',
    results: posts.length,
    data: {
      posts,
    },
  });
});

exports.getPost = catchAsync(async (req, res, next) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return next(new AppError('No post found with that ID', 404));
  }

  // Increment view count
  post.viewCount += 1;
  await post.save({ validateBeforeSave: false });

  res.status(200).json({
    status: 'success',
    data: {
      post,
    },
  });
});

exports.createPost = catchAsync(async (req, res, next) => {
  // Allow nested routes
  if (!req.body.author) req.body.author = req.user.id;

  const filteredBody = filterObj(
    req.body,
    'title',
    'content',
    'author',
    'tags',
    'status',
    'featuredImage'
  );

  const newPost = await Post.create(filteredBody);

  res.status(201).json({
    status: 'success',
    data: {
      post: newPost,
    },
  });
});

exports.updatePost = catchAsync(async (req, res, next) => {
  // 1) Check if post exists and user is the author
  const post = await Post.findById(req.params.id);
  if (!post) {
    return next(new AppError('No post found with that ID', 404));
  }

  // 2) Check if user is the author or admin
  if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new AppError('You do not have permission to update this post', 403)
    );
  }

  // 3) Filter out unwanted fields
  const filteredBody = filterObj(
    req.body,
    'title',
    'content',
    'tags',
    'status',
    'featuredImage'
  );

  // 4) Update post
  const updatedPost = await Post.findByIdAndUpdate(req.params.id, filteredBody, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    status: 'success',
    data: {
      post: updatedPost,
    },
  });
});

exports.deletePost = catchAsync(async (req, res, next) => {
  // 1) Check if post exists and user is the author
  const post = await Post.findById(req.params.id);
  if (!post) {
    return next(new AppError('No post found with that ID', 404));
  }

  // 2) Check if user is the author or admin
  if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new AppError('You do not have permission to delete this post', 403)
    );
  }

  // 3) Delete post
  await Post.findByIdAndDelete(req.params.id);

  res.status(204).json({
    status: 'success',
    data: null,
  });
});

exports.toggleLike = catchAsync(async (req, res, next) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return next(new AppError('No post found with that ID', 404));
  }

  const userId = req.user.id;
  const likeIndex = post.likes.indexOf(userId);

  if (likeIndex === -1) {
    // Add like
    post.likes.push(userId);
  } else {
    // Remove like
    post.likes.splice(likeIndex, 1);
  }

  await post.save();

  res.status(200).json({
    status: 'success',
    data: {
      likes: post.likes.length,
      isLiked: likeIndex === -1,
    },
  });
});

exports.getPostStats = catchAsync(async (req, res, next) => {
  const stats = await Post.aggregate([
    {
      $match: { author: req.user._id },
    },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalViews: { $sum: '$viewCount' },
        avgReadTime: { $avg: '$readTime' },
      },
    },
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      stats,
    },
  });
});
