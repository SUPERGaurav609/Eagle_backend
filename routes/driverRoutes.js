const express = require('express');
const {
  submitApplication,
  getApplications,
  updateApplicationStatus,
  deleteApplication,
} = require('../controllers/driverController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public
router.post('/', submitApplication);

// Admin protected
router.get('/', protect, getApplications);
router.patch('/:id/status', protect, updateApplicationStatus);
router.delete('/:id', protect, deleteApplication);

module.exports = router;
