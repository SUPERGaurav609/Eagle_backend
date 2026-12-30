const Gallery = require('../models/Gallery');
const { fileToBase64 } = require('../middleware/uploadMiddleware');

const formatItem = (doc) => ({
  id: doc._id.toString(),
  image: doc.image,
  title: doc.title,
  description: doc.description || '',
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

// @desc    Get all gallery items
// @route   GET /api/gallery
// @access  Public
const getGalleryItems = async (req, res, next) => {
  try {
    const items = await Gallery.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      data: items.map(formatItem),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Create a gallery item (supports Base64 JSON or multipart file upload)
// @route   POST /api/gallery
// @access  Private (Admin)
const createGalleryItem = async (req, res, next) => {
  try {
    const image = req.file ? fileToBase64(req.file) : (req.body.image || '').trim();
    const title = (req.body.title || '').trim();
    const description = (req.body.description || '').trim();

    if (!image || !title) {
      return res.status(400).json({
        success: false,
        message: 'Image and title are required.',
      });
    }

    const item = await Gallery.create({ image, title, description });
    return res.status(201).json({
      success: true,
      message: 'Gallery item added successfully.',
      data: formatItem(item),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update a gallery item
// @route   PUT /api/gallery/:id
// @access  Private (Admin)
const updateGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found.',
      });
    }

    if (req.file) {
      item.image = fileToBase64(req.file);
    } else if (typeof req.body.image === 'string' && req.body.image.trim()) {
      item.image = req.body.image.trim();
    }

    if (typeof req.body.title === 'string') item.title = req.body.title.trim();
    if (typeof req.body.description === 'string') item.description = req.body.description.trim();

    await item.save();
    return res.json({
      success: true,
      message: 'Gallery item updated successfully.',
      data: formatItem(item),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete a gallery item
// @route   DELETE /api/gallery/:id
// @access  Private (Admin)
const deleteGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found.',
      });
    }
    return res.json({
      success: true,
      message: 'Gallery item deleted successfully.',
      data: { id: req.params.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
};
