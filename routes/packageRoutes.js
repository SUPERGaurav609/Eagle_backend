const express = require('express');
const {
  getPackages,
  getPackageBySlug,
  createPackage,
  updatePackage,
  deletePackage,
} = require('../controllers/packageController');
const { protect } = require('../middleware/authMiddleware');
const { uploadPhoto } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Public
router.get('/', getPackages);
router.get('/:slugOrId', getPackageBySlug);

// Admin protected
router.post('/', protect, uploadPhoto.single('image'), createPackage);
router.put('/:id', protect, uploadPhoto.single('image'), updatePackage);
router.delete('/:id', protect, deletePackage);

module.exports = router;
