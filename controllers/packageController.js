const mongoose = require('mongoose');
const Package = require('../models/Package');
const { fileToBase64 } = require('../middleware/uploadMiddleware');

const slugify = (text = '') =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const formatPackage = (doc) => ({
  id: doc._id.toString(),
  title: doc.title,
  slug: doc.slug,
  destination: doc.destination,
  duration: doc.duration,
  pricePerPerson: doc.pricePerPerson || 0,
  startingPackagePrice: doc.startingPackagePrice || 0,
  discountPercent: doc.discountPercent || 0,
  imageUrl: doc.imageUrl,
  imageAlt: doc.imageAlt || doc.title,
  summary: doc.summary || '',
  highlights: Array.isArray(doc.highlights) ? doc.highlights : [],
  itinerary: Array.isArray(doc.itinerary) ? doc.itinerary : [],
  inclusions: Array.isArray(doc.inclusions) ? doc.inclusions : [],
  exclusions: Array.isArray(doc.exclusions) ? doc.exclusions : [],
  isTrending: Boolean(doc.isTrending),
  isActive: doc.isActive !== false,
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

const parseArrayField = (val) => {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return trimmed.split('\n').map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
};

const parseItineraryField = (val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string' && val.trim()) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return [];
    }
  }
  return [];
};

// @desc    Get all tour packages
// @route   GET /api/packages?trending=true&active=true
// @access  Public
const getPackages = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.trending === 'true') filter.isTrending = true;
    if (req.query.active === 'true') filter.isActive = true;

    const list = await Package.find(filter).sort({ createdAt: -1 });
    return res.json({
      success: true,
      data: list.map(formatPackage),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get single package by slug or ID
// @route   GET /api/packages/:slugOrId
// @access  Public
const getPackageBySlug = async (req, res, next) => {
  try {
    const key = req.params.slugOrId;
    let doc = await Package.findOne({ slug: key });
    if (!doc && mongoose.Types.ObjectId.isValid(key)) {
      doc = await Package.findById(key);
    }
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Package not found.',
      });
    }
    return res.json({
      success: true,
      data: formatPackage(doc),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Create a tour package
// @route   POST /api/packages
// @access  Private (Admin)
const createPackage = async (req, res, next) => {
  try {
    const title = (req.body.title || '').trim();
    const destination = (req.body.destination || '').trim();
    const duration = (req.body.duration || '').trim();
    const imageUrl = req.file ? fileToBase64(req.file) : (req.body.imageUrl || '').trim();
    const startingPackagePrice = Number(req.body.startingPackagePrice);

    if (!title || !destination || !duration || !imageUrl || Number.isNaN(startingPackagePrice)) {
      return res.status(400).json({
        success: false,
        message: 'Title, destination, duration, starting price, and image are required.',
      });
    }

    let slug = slugify(req.body.slug || title);
    const exists = await Package.findOne({ slug });
    if (exists) slug = `${slug}-${Date.now()}`;

    const pkg = await Package.create({
      title,
      slug,
      destination,
      duration,
      pricePerPerson: Number(req.body.pricePerPerson) || Math.round(startingPackagePrice / 2),
      startingPackagePrice,
      discountPercent: Number(req.body.discountPercent) || 0,
      imageUrl,
      imageAlt: (req.body.imageAlt || title).trim(),
      summary: (req.body.summary || '').trim(),
      highlights: parseArrayField(req.body.highlights),
      itinerary: parseItineraryField(req.body.itinerary),
      inclusions: parseArrayField(req.body.inclusions),
      exclusions: parseArrayField(req.body.exclusions),
      isTrending: req.body.isTrending !== undefined ? Boolean(req.body.isTrending) : true,
      isActive: req.body.isActive !== undefined ? Boolean(req.body.isActive) : true,
    });

    return res.status(201).json({
      success: true,
      message: 'Package created successfully.',
      data: formatPackage(pkg),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update a tour package
// @route   PUT /api/packages/:id
// @access  Private (Admin)
const updatePackage = async (req, res, next) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found.',
      });
    }

    if (req.file) {
      pkg.imageUrl = fileToBase64(req.file);
    } else if (typeof req.body.imageUrl === 'string' && req.body.imageUrl.trim()) {
      pkg.imageUrl = req.body.imageUrl.trim();
    }

    if (typeof req.body.title === 'string') pkg.title = req.body.title.trim();
    if (typeof req.body.slug === 'string' && req.body.slug.trim()) pkg.slug = slugify(req.body.slug);
    if (typeof req.body.destination === 'string') pkg.destination = req.body.destination.trim();
    if (typeof req.body.duration === 'string') pkg.duration = req.body.duration.trim();
    if (req.body.pricePerPerson !== undefined) pkg.pricePerPerson = Number(req.body.pricePerPerson) || 0;
    if (req.body.startingPackagePrice !== undefined) pkg.startingPackagePrice = Number(req.body.startingPackagePrice) || 0;
    if (req.body.discountPercent !== undefined) pkg.discountPercent = Number(req.body.discountPercent) || 0;
    if (typeof req.body.imageAlt === 'string') pkg.imageAlt = req.body.imageAlt.trim();
    if (typeof req.body.summary === 'string') pkg.summary = req.body.summary.trim();
    if (req.body.highlights !== undefined) pkg.highlights = parseArrayField(req.body.highlights);
    if (req.body.itinerary !== undefined) pkg.itinerary = parseItineraryField(req.body.itinerary);
    if (req.body.inclusions !== undefined) pkg.inclusions = parseArrayField(req.body.inclusions);
    if (req.body.exclusions !== undefined) pkg.exclusions = parseArrayField(req.body.exclusions);
    if (req.body.isTrending !== undefined) pkg.isTrending = Boolean(req.body.isTrending);
    if (req.body.isActive !== undefined) pkg.isActive = Boolean(req.body.isActive);

    await pkg.save();
    return res.json({
      success: true,
      message: 'Package updated successfully.',
      data: formatPackage(pkg),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete a tour package
// @route   DELETE /api/packages/:id
// @access  Private (Admin)
const deletePackage = async (req, res, next) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);
    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found.',
      });
    }
    return res.json({
      success: true,
      message: 'Package deleted successfully.',
      data: { id: req.params.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getPackages,
  getPackageBySlug,
  createPackage,
  updatePackage,
  deletePackage,
};
