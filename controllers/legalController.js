const LegalPage = require('../models/LegalPage');

const ALLOWED_SLUGS = ['terms', 'privacy'];

const formatPage = (doc) => ({
  id: doc._id.toString(),
  slug: doc.slug,
  title: doc.title,
  subtitle: doc.subtitle || '',
  content: doc.content || '',
  updatedAt: doc.updatedAt,
});

// @desc    Get all legal pages
// @route   GET /api/legal
// @access  Public
const getLegalPages = async (req, res, next) => {
  try {
    const pages = await LegalPage.find({}).sort({ slug: 1 });
    return res.json({
      success: true,
      data: pages.map(formatPage),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get single legal page by slug (terms | privacy)
// @route   GET /api/legal/:slug
// @access  Public
const getLegalPageBySlug = async (req, res, next) => {
  try {
    const slug = (req.params.slug || '').trim().toLowerCase();
    if (!ALLOWED_SLUGS.includes(slug)) {
      return res.status(404).json({
        success: false,
        message: 'Legal page not found.',
      });
    }

    const page = await LegalPage.findOne({ slug });
    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Legal page content has not been added yet.',
      });
    }

    return res.json({
      success: true,
      data: formatPage(page),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Create or update legal page by slug (Admin)
// @route   PUT /api/legal/:slug
// @access  Private (Admin)
const upsertLegalPage = async (req, res, next) => {
  try {
    const slug = (req.params.slug || '').trim().toLowerCase();
    if (!ALLOWED_SLUGS.includes(slug)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid slug. Allowed values: terms, privacy.',
      });
    }

    const title = (req.body.title || '').trim();
    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Page title is required.',
      });
    }

    const page = await LegalPage.findOneAndUpdate(
      { slug },
      {
        slug,
        title,
        subtitle: (req.body.subtitle || '').trim(),
        content: req.body.content || '',
      },
      { new: true, upsert: true, runValidators: true }
    );

    return res.json({
      success: true,
      message: `${title} saved successfully.`,
      data: formatPage(page),
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getLegalPages,
  getLegalPageBySlug,
  upsertLegalPage,
};
