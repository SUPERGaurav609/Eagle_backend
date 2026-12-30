const express = require('express');
const {
  loginAdmin,
  logoutAdmin,
  getProfile,
  updateProfile,
  changeProfilePhoto,
  changePassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { uploadPhoto } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Public Auth Routes
router.post('/login', loginAdmin);
router.post('/logout', logoutAdmin);

// Protected Profile Routes (Bearer JWT required)
router.get('/profile', protect, getProfile);
router.put('/profile', protect, uploadPhoto.single('photo'), updateProfile);
router.patch('/profile/photo', protect, uploadPhoto.single('photo'), changeProfilePhoto);
router.post('/change-password', protect, changePassword);

module.exports = router;
