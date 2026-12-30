const express = require('express');
const {
  createBooking,
  getBookingByRef,
  getBookings,
  updateBookingStatus,
  deleteBooking,
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public
router.post('/', createBooking);
router.get('/track/:bookingRef', getBookingByRef);

// Admin protected
router.get('/', protect, getBookings);
router.patch('/:id/status', protect, updateBookingStatus);
router.delete('/:id', protect, deleteBooking);

module.exports = router;
