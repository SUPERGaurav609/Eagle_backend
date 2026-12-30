const express = require('express');
const {
  getVehicles,
  getVehicleBySlug,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} = require('../controllers/vehicleController');
const { protect } = require('../middleware/authMiddleware');
const { uploadPhoto } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Public
router.get('/', getVehicles);
router.get('/:slugOrId', getVehicleBySlug);

// Admin protected
router.post('/', protect, uploadPhoto.single('image'), createVehicle);
router.put('/:id', protect, uploadPhoto.single('image'), updateVehicle);
router.delete('/:id', protect, deleteVehicle);

module.exports = router;
