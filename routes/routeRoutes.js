const express = require('express');
const {
  getRoutes,
  getRouteBySlug,
  createRoute,
  updateRoute,
  deleteRoute,
} = require('../controllers/cityRouteController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getRoutes);
router.get('/:slug', getRouteBySlug);
router.post('/', protect, createRoute);
router.put('/:id', protect, updateRoute);
router.delete('/:id', protect, deleteRoute);

module.exports = router;
