const express = require('express');
const router = express.Router();
const {
  createReview,
  getProductReviews,
  getAllReviews,
  deleteReview
} = require('../controllers/reviewController');
const { protect, admin } = require('../middleware/auth');

// Public routes
router.get('/product/:productId', getProductReviews);

// Protected routes
router.post('/', protect, createReview);
router.delete('/:id', protect, deleteReview);

// Admin routes
router.get('/', protect, admin, getAllReviews);

module.exports = router;
