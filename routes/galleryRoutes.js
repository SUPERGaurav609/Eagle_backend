const express = require('express');
const {
  getGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} = require('../controllers/galleryController');
const { protect } = require('../middleware/authMiddleware');
const { uploadPhoto } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Public
router.get('/', getGalleryItems);

// Admin protected
router.post('/', protect, uploadPhoto.single('image'), createGalleryItem);
router.put('/:id', protect, uploadPhoto.single('image'), updateGalleryItem);
router.delete('/:id', protect, deleteGalleryItem);

module.exports = router;
