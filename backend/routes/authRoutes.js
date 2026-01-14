const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  registerEmployee,
  getUserProfile,
  updateUserProfile
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/signup', registerUser);
router.post('/login', loginUser);
router.post('/employee/signup', registerEmployee);

// Protected routes
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;
