const express = require('express');
const authController = require('../controllers/authController');
const userController = require('../controllers/userController');
const { body } = require('express-validator');

const router = express.Router();

// Authentication routes
router.post(
  '/register',
  [
    body('username')
      .trim()
      .isLength({ min: 3, max: 30 })
      .withMessage('Username must be between 3 and 30 characters'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long'),
    body('passwordConfirm').custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),
  ],
  authController.signup
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').exists().withMessage('Please provide a password'),
  ],
  authController.login
);

router.get('/logout', authController.logout);

// Password reset routes
router.post('/forgot-password', authController.forgotPassword);
router.patch(
  '/reset-password/:token',
  [
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long'),
    body('passwordConfirm').custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),
  ],
  authController.resetPassword
);

// Protect all routes after this middleware
router.use(authController.protect);

// Update password for logged-in user
router.patch(
  '/update-password',
  [
    body('passwordCurrent').notEmpty().withMessage('Please provide your current password'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long'),
    body('passwordConfirm').custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),
  ],
  authController.updatePassword
);

// Get current user profile
router.get('/profile', userController.getMe, userController.getUser);

// Update current user profile
router.patch(
  '/update-profile',
  [
    body('email').optional().isEmail().withMessage('Please provide a valid email'),
    body('username')
      .optional()
      .trim()
      .isLength({ min: 3, max: 30 })
      .withMessage('Username must be between 3 and 30 characters'),
  ],
  userController.updateMe
);

// Delete current user account
router.delete('/delete-account', userController.deleteMe);

module.exports = router;
