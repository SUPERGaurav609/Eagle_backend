const mongoose = require('mongoose');
const City = require('../models/City');
const Route = require('../models/Route');

const slugify = (text = '') =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const formatCity = (doc) => ({
  id: doc._id.toString(),
  name: doc.name,
  slug: doc.slug,
  state: doc.state || 'India',
  cabsAvailable: doc.cabsAvailable || '100+ Cabs',
  tagline: doc.tagline || '',
  imageUrl: doc.imageUrl || '',
  blogContent: doc.blogContent || '',
  isActive: doc.isActive !== false,
  createdAt: doc.createdAt,
});

const formatRoute = (doc) => {
  const prices = Array.isArray(doc.vehiclePrices) ? doc.vehiclePrices : [];
  const sedan = prices.find((p) => p.type.toLowerCase() === 'sedan');
  const suv = prices.find((p) => p.type.toLowerCase() === 'suv');
  const tempo = prices.find((p) => p.type.toLowerCase().includes('tempo'));
  return {
    id: doc._id.toString(),
    city: doc.city,
    citySlug: doc.citySlug,
    origin: doc.origin,
    destination: doc.destination,
    slug: doc.slug,
    distanceKm: doc.distanceKm || 0,
    estimatedDuration: doc.estimatedDuration || '',
    description: doc.description || '',
    vehiclePrices: prices,
    sedanFare: sedan ? sedan.price : prices[0]?.price || 0,
    suvFare: suv ? suv.price : 0,
    tempoFare: tempo ? tempo.price : 0,
    isPopular: Boolean(doc.isPopular),
    isActive: doc.isActive !== false,
    createdAt: doc.createdAt,
  };
};

// ===== CITIES =====
const getCities = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.active === 'true') filter.isActive = true;
    const list = await City.find(filter).sort({ name: 1 });
    return res.json({ success: true, data: list.map(formatCity) });
  } catch (error) {
    return next(error);
  }
};

const getCityBySlug = async (req, res, next) => {
  try {
    const key = (req.params.slug || '').trim().toLowerCase();
    const city = await City.findOne({ slug: key });
    if (!city) {
      return res.status(404).json({ success: false, message: 'City not found.' });
    }
    return res.json({ success: true, data: formatCity(city) });
  } catch (error) {
    return next(error);
  }
};

const createCity = async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    if (!name) {
      return res.status(400).json({ success: false, message: 'City name is required.' });
    }
    let slug = slugify(req.body.slug || name);
    const exists = await City.findOne({ slug });
    if (exists) {
      return res.status(400).json({ success: false, message: 'City already exists.' });
    }
    const city = await City.create({
      name,
      slug,
      state: (req.body.state || 'India').trim(),
      cabsAvailable: (req.body.cabsAvailable || '100+ Cabs').trim(),
      tagline: (req.body.tagline || 'Local & Outstation Hub').trim(),
      imageUrl: (req.body.imageUrl || '').trim(),
      blogContent: req.body.blogContent || '',
      isActive: req.body.isActive !== undefined ? Boolean(req.body.isActive) : true,
    });
    return res.status(201).json({ success: true, message: 'City added.', data: formatCity(city) });
  } catch (error) {
    return next(error);
  }
};

const updateCity = async (req, res, next) => {
  try {
    const city = await City.findById(req.params.id);
    if (!city) return res.status(404).json({ success: false, message: 'City not found.' });
    if (req.body.name !== undefined) city.name = req.body.name.trim();
    if (req.body.slug !== undefined && req.body.slug.trim()) city.slug = slugify(req.body.slug);
    if (req.body.state !== undefined) city.state = req.body.state.trim();
    if (req.body.cabsAvailable !== undefined) city.cabsAvailable = req.body.cabsAvailable.trim();
    if (req.body.tagline !== undefined) city.tagline = req.body.tagline.trim();
    if (req.body.imageUrl !== undefined) city.imageUrl = String(req.body.imageUrl).trim();
    if (req.body.blogContent !== undefined) city.blogContent = String(req.body.blogContent);
    if (req.body.isActive !== undefined) city.isActive = Boolean(req.body.isActive);
    await city.save();
    return res.json({ success: true, message: 'City updated.', data: formatCity(city) });
  } catch (error) {
    return next(error);
  }
};

const deleteCity = async (req, res, next) => {
  try {
    const city = await City.findByIdAndDelete(req.params.id);
    if (!city) return res.status(404).json({ success: false, message: 'City not found.' });
    return res.json({ success: true, message: 'City deleted.', data: { id: req.params.id } });
  } catch (error) {
    return next(error);
  }
};

// ===== ROUTES =====
const getRoutes = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.citySlug) filter.citySlug = req.query.citySlug.toLowerCase().trim();
    if (req.query.popular === 'true') filter.isPopular = true;
    if (req.query.active === 'true') filter.isActive = true;
    const list = await Route.find(filter).sort({ createdAt: -1 });
    return res.json({ success: true, data: list.map(formatRoute) });
  } catch (error) {
    return next(error);
  }
};

const getRouteBySlug = async (req, res, next) => {
  try {
    const key = (req.params.slug || '').trim().toLowerCase();
    let doc = await Route.findOne({ slug: key });
    if (!doc && mongoose.Types.ObjectId.isValid(key)) {
      doc = await Route.findById(key);
    }
    if (!doc) {
      return res.status(404).json({ success: false, message: 'Route not found.' });
    }
    return res.json({ success: true, data: formatRoute(doc) });
  } catch (error) {
    return next(error);
  }
};

const createRoute = async (req, res, next) => {
  try {
    const origin = (req.body.origin || req.body.from || '').trim();
    const destination = (req.body.destination || req.body.to || '').trim();
    const city = (req.body.city || origin).trim();
    if (!origin || !destination) {
      return res.status(400).json({
        success: false,
        message: 'Origin and destination are required.',
      });
    }

    let slug = slugify(req.body.slug || `${origin}-to-${destination}-cab`);
    const exists = await Route.findOne({ slug });
    if (exists) slug = `${slug}-${Date.now()}`;

    const vehiclePrices = Array.isArray(req.body.vehiclePrices)
      ? req.body.vehiclePrices
          .filter((vp) => vp && vp.type && vp.name && Number(vp.price) >= 0)
          .map((vp) => ({
            type: String(vp.type).trim(),
            name: String(vp.name).trim(),
            price: Number(vp.price),
            imageUrl: vp.imageUrl ? String(vp.imageUrl).trim() : '',
          }))
      : [];

    const route = await Route.create({
      city,
      citySlug: slugify(req.body.citySlug || city),
      origin,
      destination,
      slug,
      distanceKm: Number(req.body.distanceKm) || 0,
      estimatedDuration: (req.body.estimatedDuration || '').trim(),
      description: (req.body.description || '').trim(),
      vehiclePrices,
      isPopular: req.body.isPopular !== undefined ? Boolean(req.body.isPopular) : true,
      isActive: req.body.isActive !== undefined ? Boolean(req.body.isActive) : true,
    });

    return res.status(201).json({
      success: true,
      message: 'Route created successfully.',
      data: formatRoute(route),
    });
  } catch (error) {
    return next(error);
  }
};

const updateRoute = async (req, res, next) => {
  try {
    const route = await Route.findById(req.params.id);
    if (!route) return res.status(404).json({ success: false, message: 'Route not found.' });

    if (req.body.city !== undefined) {
      route.city = req.body.city.trim();
      route.citySlug = slugify(req.body.citySlug || req.body.city);
    }
    if (req.body.origin !== undefined) route.origin = req.body.origin.trim();
    if (req.body.destination !== undefined) route.destination = req.body.destination.trim();
    if (req.body.slug !== undefined && req.body.slug.trim()) route.slug = slugify(req.body.slug);
    if (req.body.distanceKm !== undefined) route.distanceKm = Number(req.body.distanceKm) || 0;
    if (req.body.estimatedDuration !== undefined) route.estimatedDuration = req.body.estimatedDuration.trim();
    if (req.body.description !== undefined) route.description = req.body.description.trim();
    if (Array.isArray(req.body.vehiclePrices)) {
      route.vehiclePrices = req.body.vehiclePrices
        .filter((vp) => vp && vp.type && vp.name && Number(vp.price) >= 0)
        .map((vp) => ({
          type: String(vp.type).trim(),
          name: String(vp.name).trim(),
          price: Number(vp.price),
          imageUrl: vp.imageUrl ? String(vp.imageUrl).trim() : '',
        }));
    }
    if (req.body.isPopular !== undefined) route.isPopular = Boolean(req.body.isPopular);
    if (req.body.isActive !== undefined) route.isActive = Boolean(req.body.isActive);

    await route.save();
    return res.json({ success: true, message: 'Route updated.', data: formatRoute(route) });
  } catch (error) {
    return next(error);
  }
};

const deleteRoute = async (req, res, next) => {
  try {
    const route = await Route.findByIdAndDelete(req.params.id);
    if (!route) return res.status(404).json({ success: false, message: 'Route not found.' });
    return res.json({ success: true, message: 'Route deleted.', data: { id: req.params.id } });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getCities,
  getCityBySlug,
  createCity,
  updateCity,
  deleteCity,
  getRoutes,
  getRouteBySlug,
  createRoute,
  updateRoute,
  deleteRoute,
};
