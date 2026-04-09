const express = require('express');
const router = express.Router();
const {
  register,
  login,
  forgotPassword,
  resetPassword,
  getMe
} = require('../controllers/authController');
const auth = require('../middleware/auth');

// Public Routes

// Register a new user
router.post('/register', register);

// Login user
router.post('/login', login);

// Forgot password (send reset link)
router.post('/forgot-password', forgotPassword);

// Reset password using token (from email link)
router.post('/reset-password', resetPassword);

// Protected Routes 

// Get logged-in user info
router.get('/me', auth, getMe);

module.exports = router;