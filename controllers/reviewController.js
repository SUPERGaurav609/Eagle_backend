const Review = require('../models/Review');

const formatReview = (doc) => ({
  id: doc._id.toString(),
  customerName: doc.customerName,
  city: doc.city || 'India',
  rating: doc.rating || 5,
  comment: doc.comment,
  status: doc.status,
  createdAt: doc.createdAt ? doc.createdAt.toISOString().slice(0, 10) : '',
  updatedAt: doc.updatedAt,
});

// @desc    Get approved reviews (Public)
// @route   GET /api/reviews
// @access  Public
const getApprovedReviews = async (req, res, next) => {
  try {
    const list = await Review.find({ status: 'approved' }).sort({ createdAt: -1 });
    return res.json({
      success: true,
      data: list.map(formatReview),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get all reviews for moderation (Admin)
// @route   GET /api/reviews/all
// @access  Private (Admin)
const getAllReviews = async (req, res, next) => {
  try {
    const list = await Review.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      data: list.map(formatReview),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Submit a review (Public — defaults to pending)
// @route   POST /api/reviews
// @access  Public
const submitReview = async (req, res, next) => {
  try {
    const customerName = (req.body.customerName || req.body.name || '').trim();
    const comment = (req.body.comment || req.body.message || '').trim();
    const rating = Math.min(5, Math.max(1, Number(req.body.rating) || 5));

    if (!customerName || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Customer name and review comment are required.',
      });
    }

    const review = await Review.create({
      customerName,
      city: (req.body.city || 'India').trim(),
      rating,
      comment,
      status: 'pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your review has been submitted for moderation.',
      data: formatReview(review),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update review status (Admin)
// @route   PATCH /api/reviews/:id/status
// @access  Private (Admin)
const updateReviewStatus = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found.',
      });
    }
    if (['pending', 'approved', 'hidden'].includes(req.body.status)) {
      review.status = req.body.status;
    }
    await review.save();
    return res.json({
      success: true,
      message: 'Review status updated.',
      data: formatReview(review),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete a review (Admin)
// @route   DELETE /api/reviews/:id
// @access  Private (Admin)
const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found.',
      });
    }
    return res.json({
      success: true,
      message: 'Review deleted.',
      data: { id: req.params.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getApprovedReviews,
  getAllReviews,
  submitReview,
  updateReviewStatus,
  deleteReview,
};
