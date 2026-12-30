const express = require('express');
const { getDashboardStats } = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   GET /api/dashboard
// @access  Private (Admin)
router.get('/', protect, getDashboardStats);

module.exports = router;
