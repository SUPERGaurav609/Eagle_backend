const express = require('express');
const {
  getCities,
  getCityBySlug,
  createCity,
  updateCity,
  deleteCity,
} = require('../controllers/cityRouteController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getCities);
router.get('/:slug', getCityBySlug);
router.post('/', protect, createCity);
router.put('/:id', protect, updateCity);
router.delete('/:id', protect, deleteCity);

module.exports = router;
