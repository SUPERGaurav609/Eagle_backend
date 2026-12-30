const Banner = require('../models/Banner');
const { fileToBase64 } = require('../middleware/uploadMiddleware');

const sanitizeBanner = (b) => ({
  id: b._id,
  title: b.title,
  subtitle: b.subtitle,
  imageUrl: b.imageUrl,
  imageAlt: b.imageAlt,
  ctaText: b.ctaText,
  ctaLink: b.ctaLink,
  placement: b.placement,
  order: b.order,
  isActive: b.isActive,
  createdAt: b.createdAt,
  updatedAt: b.updatedAt,
});

// GET /api/banners
const getBanners = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.placement) {
      filter.placement = req.query.placement;
    }
    if (req.query.active === 'true') {
      filter.isActive = true;
    }
    const list = await Banner.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({
      success: true,
      data: list.map(sanitizeBanner),
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/banners (Admin protected)
const createBanner = async (req, res, next) => {
  try {
    const { title, subtitle, imageUrl, imageAlt, ctaText, ctaLink, placement, order, isActive } =
      req.body;

    const resolvedImage = req.file ? fileToBase64(req.file) : imageUrl;
    if (!title || !resolvedImage) {
      res.status(400);
      throw new Error('Banner title and image (Base64 file or URL) are required');
    }

    const banner = await Banner.create({
      title,
      subtitle: subtitle || '',
      imageUrl: resolvedImage,
      imageAlt: imageAlt || title,
      ctaText: ctaText || 'Book Now',
      ctaLink: ctaLink || '/packages',
      placement: placement || 'hero',
      order: Number(order) || 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true,
    });

    res.status(201).json({
      success: true,
      message: 'Banner created successfully',
      data: sanitizeBanner(banner),
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/banners/:id (Admin protected)
const updateBanner = async (req, res, next) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) {
      res.status(404);
      throw new Error('Banner not found');
    }

    const { title, subtitle, imageUrl, imageAlt, ctaText, ctaLink, placement, order, isActive } =
      req.body;

    if (title !== undefined) banner.title = title;
    if (subtitle !== undefined) banner.subtitle = subtitle;
    if (imageAlt !== undefined) banner.imageAlt = imageAlt;
    if (ctaText !== undefined) banner.ctaText = ctaText;
    if (ctaLink !== undefined) banner.ctaLink = ctaLink;
    if (placement !== undefined) banner.placement = placement;
    if (order !== undefined) banner.order = Number(order) || 0;
    if (isActive !== undefined) banner.isActive = Boolean(isActive);

    if (req.file) {
      banner.imageUrl = fileToBase64(req.file);
    } else if (imageUrl !== undefined) {
      banner.imageUrl = imageUrl;
    }

    await banner.save();

    res.json({
      success: true,
      message: 'Banner updated successfully',
      data: sanitizeBanner(banner),
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/banners/:id (Admin protected)
const deleteBanner = async (req, res, next) => {
  try {
    const banner = await Banner.findByIdAndDelete(req.params.id);
    if (!banner) {
      res.status(404);
      throw new Error('Banner not found');
    }
    res.json({
      success: true,
      message: 'Banner deleted successfully',
      data: { id: req.params.id },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getBanners, createBanner, updateBanner, deleteBanner };
