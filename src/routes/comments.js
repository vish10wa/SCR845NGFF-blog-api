const express = require('express');
const commentController = require('../controllers/commentController');
const authController = require('../controllers/authController');

const router = express.Router({ mergeParams: true });

// Protect all routes after this middleware
router.use(authController.protect);

// Nested routes for comment replies
router.route('/:commentId/replies')
  .post(commentController.setPostUserIds, commentController.createComment);

router
  .route('/')
  .get(commentController.getAllComments)
  .post(commentController.setPostUserIds, commentController.createComment);

router
  .route('/:id')
  .get(commentController.getComment)
  .patch(commentController.updateComment)
  .delete(commentController.deleteComment);

// Like/Unlike a comment
router
  .route('/:id/like')
  .patch(commentController.toggleLikeComment);

module.exports = router;
