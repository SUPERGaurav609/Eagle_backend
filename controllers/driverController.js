const DriverApplication = require('../models/DriverApplication');

const formatDriver = (doc) => ({
  id: doc._id.toString(),
  name: doc.name,
  mobile: doc.mobile,
  email: doc.email || '',
  city: doc.city,
  vehicleModel: doc.vehicleModel || '',
  licenseNumber: doc.licenseNumber || '',
  experienceYears: doc.experienceYears || 0,
  message: doc.message,
  driverImage: doc.driverImage,
  vehicleImage: doc.vehicleImage,
  status: doc.status,
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

// @desc    Submit Partner / Driver Application (Public — both photos mandatory)
// @route   POST /api/drivers
// @access  Public
const submitApplication = async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const mobile = (req.body.mobile || '').trim();
    const city = (req.body.city || '').trim();
    const message = (req.body.message || '').trim();
    const driverImage = (req.body.driverImage || '').trim();
    const vehicleImage = (req.body.vehicleImage || '').trim();

    if (!name || !mobile || !city || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, mobile, base city, and permit/availability are required.',
      });
    }
    if (!driverImage || !vehicleImage) {
      return res.status(400).json({
        success: false,
        message: 'Both Driver photo and Vehicle photo are required.',
      });
    }

    const appDoc = await DriverApplication.create({
      name,
      mobile,
      email: (req.body.email || '').trim(),
      city,
      vehicleModel: (req.body.vehicleModel || '').trim(),
      licenseNumber: (req.body.licenseNumber || '').trim(),
      experienceYears: Number(req.body.experienceYears) || 0,
      message,
      driverImage,
      vehicleImage,
      status: 'pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Partner / Driver application submitted successfully!',
      data: formatDriver(appDoc),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get all driver applications (Admin)
// @route   GET /api/drivers?status=pending
// @access  Private (Admin)
const getApplications = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && ['pending', 'approved', 'rejected'].includes(req.query.status)) {
      filter.status = req.query.status;
    }
    const list = await DriverApplication.find(filter).sort({ createdAt: -1 });
    return res.json({
      success: true,
      data: list.map(formatDriver),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update driver application status (Admin)
// @route   PATCH /api/drivers/:id/status
// @access  Private (Admin)
const updateApplicationStatus = async (req, res, next) => {
  try {
    const appDoc = await DriverApplication.findById(req.params.id);
    if (!appDoc) {
      return res.status(404).json({
        success: false,
        message: 'Driver application not found.',
      });
    }
    if (['pending', 'approved', 'rejected'].includes(req.body.status)) {
      appDoc.status = req.body.status;
    }
    await appDoc.save();
    return res.json({
      success: true,
      message: 'Driver application status updated.',
      data: formatDriver(appDoc),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete driver application (Admin)
// @route   DELETE /api/drivers/:id
// @access  Private (Admin)
const deleteApplication = async (req, res, next) => {
  try {
    const appDoc = await DriverApplication.findByIdAndDelete(req.params.id);
    if (!appDoc) {
      return res.status(404).json({
        success: false,
        message: 'Driver application not found.',
      });
    }
    return res.json({
      success: true,
      message: 'Driver application deleted.',
      data: { id: req.params.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  submitApplication,
  getApplications,
  updateApplicationStatus,
  deleteApplication,
};
