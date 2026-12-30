const express = require('express');
const { getFaqs, createFaq, updateFaq, deleteFaq } = require('../controllers/faqController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public
router.get('/', getFaqs);

// Admin protected
router.post('/', protect, createFaq);
router.put('/:id', protect, updateFaq);
router.delete('/:id', protect, deleteFaq);

module.exports = router;
