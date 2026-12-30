const Faq = require('../models/Faq');

const formatFaq = (doc) => ({
  id: doc._id.toString(),
  question: doc.question,
  answer: doc.answer,
  q: doc.question,
  a: doc.answer,
  order: doc.order || 0,
  isActive: doc.isActive !== false,
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

// @desc    Get FAQs (Public; ?active=true filters active only)
// @route   GET /api/faqs
// @access  Public
const getFaqs = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.active === 'true') filter.isActive = true;
    const list = await Faq.find(filter).sort({ order: 1, createdAt: 1 });
    return res.json({
      success: true,
      data: list.map(formatFaq),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Create FAQ (Admin)
// @route   POST /api/faqs
// @access  Private (Admin)
const createFaq = async (req, res, next) => {
  try {
    const question = (req.body.question || req.body.q || '').trim();
    const answer = (req.body.answer || req.body.a || '').trim();
    if (!question || !answer) {
      return res.status(400).json({
        success: false,
        message: 'Question and answer are required.',
      });
    }

    const faq = await Faq.create({
      question,
      answer,
      order: Number(req.body.order) || 0,
      isActive: req.body.isActive !== undefined ? Boolean(req.body.isActive) : true,
    });

    return res.status(201).json({
      success: true,
      message: 'FAQ added successfully.',
      data: formatFaq(faq),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update FAQ (Admin)
// @route   PUT /api/faqs/:id
// @access  Private (Admin)
const updateFaq = async (req, res, next) => {
  try {
    const faq = await Faq.findById(req.params.id);
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: 'FAQ not found.',
      });
    }

    if (req.body.question !== undefined || req.body.q !== undefined) {
      faq.question = String(req.body.question ?? req.body.q).trim();
    }
    if (req.body.answer !== undefined || req.body.a !== undefined) {
      faq.answer = String(req.body.answer ?? req.body.a).trim();
    }
    if (req.body.order !== undefined) faq.order = Number(req.body.order) || 0;
    if (req.body.isActive !== undefined) faq.isActive = Boolean(req.body.isActive);

    await faq.save();
    return res.json({
      success: true,
      message: 'FAQ updated successfully.',
      data: formatFaq(faq),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete FAQ (Admin)
// @route   DELETE /api/faqs/:id
// @access  Private (Admin)
const deleteFaq = async (req, res, next) => {
  try {
    const faq = await Faq.findByIdAndDelete(req.params.id);
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: 'FAQ not found.',
      });
    }
    return res.json({
      success: true,
      message: 'FAQ deleted successfully.',
      data: { id: req.params.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
};
