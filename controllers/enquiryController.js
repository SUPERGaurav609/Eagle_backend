const Enquiry = require('../models/Enquiry');

const formatEnquiry = (doc) => ({
  id: doc._id.toString(),
  type: doc.type,
  name: doc.name,
  mobile: doc.mobile,
  email: doc.email || '',
  city: doc.city || '',
  message: doc.message || '',
  vehicleModel: doc.vehicleModel || '',
  licenseNumber: doc.licenseNumber || '',
  experienceYears: doc.experienceYears || 0,
  status: doc.status,
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

// @desc    Submit new enquiry / contact / driver application (Public)
// @route   POST /api/enquiries
// @access  Public
const createEnquiry = async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const mobile = (req.body.mobile || req.body.phone || '').trim();
    if (!name || !mobile) {
      return res.status(400).json({
        success: false,
        message: 'Name and mobile number are required.',
      });
    }

    const type = ['customer', 'driver', 'contact'].includes(req.body.type)
      ? req.body.type
      : 'contact';

    const enquiry = await Enquiry.create({
      type,
      name,
      mobile,
      email: (req.body.email || '').trim(),
      city: (req.body.city || '').trim(),
      message: (req.body.message || req.body.subject || '').trim(),
      vehicleModel: (req.body.vehicleModel || '').trim(),
      licenseNumber: (req.body.licenseNumber || '').trim(),
      experienceYears: Number(req.body.experienceYears) || 0,
      status: 'new',
    });

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully! Our team will contact you shortly.',
      data: formatEnquiry(enquiry),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get all enquiries (Admin)
// @route   GET /api/enquiries?type=contact
// @access  Private (Admin)
const getEnquiries = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.type && req.query.type !== 'all') {
      filter.type = req.query.type;
    }
    const list = await Enquiry.find(filter).sort({ createdAt: -1 });
    return res.json({
      success: true,
      data: list.map(formatEnquiry),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update enquiry status (Admin)
// @route   PATCH /api/enquiries/:id/status
// @access  Private (Admin)
const updateEnquiryStatus = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      });
    }
    if (['new', 'in_review', 'resolved'].includes(req.body.status)) {
      enquiry.status = req.body.status;
    }
    await enquiry.save();
    return res.json({
      success: true,
      message: 'Enquiry status updated.',
      data: formatEnquiry(enquiry),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete enquiry (Admin)
// @route   DELETE /api/enquiries/:id
// @access  Private (Admin)
const deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      });
    }
    return res.json({
      success: true,
      message: 'Enquiry deleted.',
      data: { id: req.params.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
};
