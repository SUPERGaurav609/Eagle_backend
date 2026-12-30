const mongoose = require('mongoose');
const Vehicle = require('../models/Vehicle');
const { fileToBase64 } = require('../middleware/uploadMiddleware');

const formatVehicle = (doc) => {
  const raw = doc.toObject ? doc.toObject() : doc;
  const title = raw.title || raw.name || '';
  const type = raw.type || raw.category || 'Sedan';
  const pricePerKm = Number(raw.pricePerKm ?? raw.ratePerKm ?? 0);
  const message = raw.message || raw.description || '';
  return {
    id: raw._id.toString(),
    title,
    name: title,
    type,
    category: type,
    pricePerKm,
    ratePerKm: pricePerKm,
    message,
    description: message,
    imageUrl: raw.imageUrl || raw.image || '',
    imageAlt: raw.imageAlt || title,
    features: Array.isArray(raw.features) ? raw.features : [],
    isActive: raw.isActive !== false,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
};

const parseFeatures = (val) => {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return trimmed.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
};

// @desc    Get all fleet vehicles
// @route   GET /api/fleet?active=true
// @access  Public
const getVehicles = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.active === 'true') filter.isActive = true;
    const list = await Vehicle.find(filter).sort({ createdAt: -1 });
    return res.json({
      success: true,
      data: list.map(formatVehicle),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get single vehicle by ID
// @route   GET /api/fleet/:id
// @access  Public
const getVehicleBySlug = async (req, res, next) => {
  try {
    const key = req.params.slugOrId;
    let doc = null;
    if (mongoose.Types.ObjectId.isValid(key)) {
      doc = await Vehicle.findById(key);
    }
    if (!doc) {
      doc = await Vehicle.findOne({ slug: key });
    }
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found.',
      });
    }
    return res.json({
      success: true,
      data: formatVehicle(doc),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Create a vehicle (simplified: image, title, pricePerKm, message, features)
// @route   POST /api/fleet
// @access  Private (Admin)
const createVehicle = async (req, res, next) => {
  try {
    const title = (req.body.title || req.body.name || '').trim();
    const type = (req.body.type || req.body.category || 'Sedan').trim();
    const imageUrl = req.file ? fileToBase64(req.file) : (req.body.imageUrl || req.body.image || '').trim();
    const pricePerKm = Number(req.body.pricePerKm ?? req.body.ratePerKm);
    const message = (req.body.message || req.body.description || '').trim();
    const features = parseFeatures(req.body.features);

    if (!title || !imageUrl || Number.isNaN(pricePerKm)) {
      return res.status(400).json({
        success: false,
        message: 'Title, price per km, and image are required.',
      });
    }

    const vehicle = await Vehicle.create({
      title,
      type,
      pricePerKm,
      message,
      imageUrl,
      features: features.length
        ? features
        : ['Dual Airbags', 'GPS Tracked', 'USB Charging', 'First Aid Kit'],
      isActive: req.body.isActive !== undefined ? Boolean(req.body.isActive) : true,
    });

    return res.status(201).json({
      success: true,
      message: 'Vehicle added successfully.',
      data: formatVehicle(vehicle),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update a vehicle
// @route   PUT /api/fleet/:id
// @access  Private (Admin)
const updateVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found.',
      });
    }

    if (req.file) {
      vehicle.imageUrl = fileToBase64(req.file);
    } else if (typeof (req.body.imageUrl || req.body.image) === 'string' && (req.body.imageUrl || req.body.image).trim()) {
      vehicle.imageUrl = (req.body.imageUrl || req.body.image).trim();
    }

    if (req.body.title !== undefined || req.body.name !== undefined) {
      vehicle.title = String(req.body.title ?? req.body.name).trim();
    }
    if (req.body.type !== undefined || req.body.category !== undefined) {
      vehicle.type = String(req.body.type ?? req.body.category).trim();
    }
    if (req.body.pricePerKm !== undefined || req.body.ratePerKm !== undefined) {
      vehicle.pricePerKm = Number(req.body.pricePerKm ?? req.body.ratePerKm) || 0;
    }
    if (req.body.message !== undefined || req.body.description !== undefined) {
      vehicle.message = String(req.body.message ?? req.body.description).trim();
    }
    if (req.body.features !== undefined) {
      vehicle.features = parseFeatures(req.body.features);
    }
    if (req.body.isActive !== undefined) {
      vehicle.isActive = Boolean(req.body.isActive);
    }

    await vehicle.save();
    return res.json({
      success: true,
      message: 'Vehicle updated successfully.',
      data: formatVehicle(vehicle),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete a vehicle
// @route   DELETE /api/fleet/:id
// @access  Private (Admin)
const deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found.',
      });
    }
    return res.json({
      success: true,
      message: 'Vehicle deleted successfully.',
      data: { id: req.params.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getVehicles,
  getVehicleBySlug,
  createVehicle,
  updateVehicle,
  deleteVehicle,
};
