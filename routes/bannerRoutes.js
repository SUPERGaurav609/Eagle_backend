const express = require('express');
const {
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner,
} = require('../controllers/bannerController');
const { protect } = require('../middleware/authMiddleware');
const { uploadPhoto } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Public GET (Homepage & Promo Banners)
router.get('/', getBanners);

// Admin Protected CRUD (supports Base64 JSON or multipart file upload)
router.post('/', protect, uploadPhoto.single('image'), createBanner);
router.put('/:id', protect, uploadPhoto.single('image'), updateBanner);
router.delete('/:id', protect, deleteBanner);

module.exports = router;
