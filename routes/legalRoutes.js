const express = require('express');
const {
  getLegalPages,
  getLegalPageBySlug,
  upsertLegalPage,
} = require('../controllers/legalController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getLegalPages);
router.get('/:slug', getLegalPageBySlug);
router.put('/:slug', protect, upsertLegalPage);

module.exports = router;
