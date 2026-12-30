const express = require('express');
const {
  getApprovedReviews,
  getAllReviews,
  submitReview,
  updateReviewStatus,
  deleteReview,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public
router.get('/', getApprovedReviews);
router.post('/', submitReview);

// Admin protected
router.get('/all', protect, getAllReviews);
router.patch('/:id/status', protect, updateReviewStatus);
router.delete('/:id', protect, deleteReview);

module.exports = router;
