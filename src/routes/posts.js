const express = require('express');
const postController = require('../controllers/postController');
const authController = require('../controllers/authController');
const commentRouter = require('./comments');

const router = express.Router();

// Nested routes for comments
router.use('/:postId/comments', commentRouter);

// Public routes
router
  .route('/')
  .get(postController.getAllPosts)
  .post(authController.protect, postController.createPost);

router
  .route('/:id')
  .get(postController.getPost)
  .patch(authController.protect, postController.updatePost)
  .delete(authController.protect, postController.deletePost);

// Like/Unlike a post
router
  .route('/:id/like')
  .patch(authController.protect, postController.toggleLike);

// Get post stats for the authenticated user
router
  .route('/stats')
  .get(authController.protect, postController.getPostStats);

// Get posts by user
router.get('/user/:userId', postController.getUserPosts);

module.exports = router;
