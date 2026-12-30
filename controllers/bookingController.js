const Booking = require('../models/Booking');

const ALLOWED_STATUSES = ['pending', 'confirmed', 'assigned', 'processing', 'started', 'completed', 'rejected', 'cancelled'];

const formatBooking = (doc) => ({
  id: doc._id.toString(),
  bookingRef: doc.bookingRef,
  serviceType: doc.serviceType,
  tripSubType: doc.tripSubType,
  packageId: doc.packageId,
  packageTitle: doc.packageTitle,
  bookingMode: doc.bookingMode,
  pickupLocation: doc.pickupLocation,
  dropLocation: doc.dropLocation,
  pickupDate: doc.pickupDate,
  pickupTime: doc.pickupTime,
  vehicleCategory: doc.vehicleCategory,
  passengers: doc.passengers,
  customerName: doc.customerName,
  customerMobile: doc.customerMobile,
  customerEmail: doc.customerEmail,
  additionalRequirements: doc.additionalRequirements,
  estimatedFare: doc.estimatedFare,
  payableAmount: doc.payableAmount || doc.estimatedFare,
  status: doc.status,
  paymentStatus: doc.paymentStatus,
  paymentProvider: doc.paymentProvider,
  paymentRef: doc.paymentRef,
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

const generateUniqueBookingRef = async () => {
  const year = new Date().getFullYear();
  for (let i = 0; i < 10; i += 1) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const ref = `EC-${year}-${num}`;
    // eslint-disable-next-line no-await-in-loop
    const exists = await Booking.exists({ bookingRef: ref });
    if (!exists) return ref;
  }
  return `EC-${year}-${Date.now().toString().slice(-5)}`;
};

// @desc    Create a new booking (Public — generates unique Booking ID)
// @route   POST /api/bookings
// @access  Public
const createBooking = async (req, res, next) => {
  try {
    const pickupLocation = (req.body.pickupLocation || '').trim();
    const customerName = (req.body.customerName || '').trim();
    const customerMobile = (req.body.customerMobile || req.body.customerPhone || req.body.mobile || '').trim();

    if (!pickupLocation || !customerName || !customerMobile) {
      return res.status(400).json({
        success: false,
        message: 'Pickup location, customer name, and mobile number are required.',
      });
    }

    const bookingRef = await generateUniqueBookingRef();
    const estimatedFare = Number(req.body.estimatedFare) || 0;
    const payableAmount = Number(req.body.payableAmount) || estimatedFare;

    const booking = await Booking.create({
      bookingRef,
      serviceType: req.body.serviceType || 'outstation',
      tripSubType: req.body.tripSubType || '',
      packageId: req.body.packageId || '',
      packageTitle: req.body.packageTitle || '',
      bookingMode: req.body.bookingMode || '',
      pickupLocation,
      dropLocation: (req.body.dropLocation || '').trim(),
      pickupDate: (req.body.pickupDate || req.body.travelDate || '').trim(),
      pickupTime: (req.body.pickupTime || req.body.travelTime || '').trim(),
      vehicleCategory: (req.body.vehicleCategory || 'SEDAN').toString().toUpperCase(),
      passengers: Number(req.body.passengers) || 4,
      customerName,
      customerMobile,
      customerEmail: (req.body.customerEmail || '').trim(),
      additionalRequirements: (req.body.additionalRequirements || req.body.notes || '').trim(),
      estimatedFare,
      payableAmount,
      status: 'pending',
      paymentStatus: req.body.paymentStatus || 'unpaid',
    });

    return res.status(201).json({
      success: true,
      message: `Booking created successfully! Your Booking ID is ${bookingRef}`,
      data: formatBooking(booking),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Track booking by Booking ID (Public)
// @route   GET /api/bookings/track/:bookingRef
// @access  Public
const getBookingByRef = async (req, res, next) => {
  try {
    const ref = (req.params.bookingRef || '').trim().toUpperCase();
    const booking = await Booking.findOne({ bookingRef: ref });
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking ID not found. Please check your reference number.',
      });
    }
    return res.json({
      success: true,
      data: formatBooking(booking),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings?status=pending&search=EC-2026
// @access  Private (Admin)
const getBookings = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && ALLOWED_STATUSES.includes(req.query.status)) {
      filter.status = req.query.status;
    }
    if (req.query.search && req.query.search.trim()) {
      const rx = new RegExp(req.query.search.trim(), 'i');
      filter.$or = [
        { bookingRef: rx },
        { customerName: rx },
        { customerMobile: rx },
        { packageTitle: rx },
      ];
    }

    const list = await Booking.find(filter).sort({ createdAt: -1 });
    return res.json({
      success: true,
      data: list.map(formatBooking),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update booking status / payment (Admin)
// @route   PATCH /api/bookings/:id/status
// @access  Private (Admin)
const updateBookingStatus = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.',
      });
    }

    if (req.body.status) {
      if (!ALLOWED_STATUSES.includes(req.body.status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status. Allowed: ${ALLOWED_STATUSES.join(', ')}`,
        });
      }
      booking.status = req.body.status;
    }
    if (req.body.paymentStatus) booking.paymentStatus = req.body.paymentStatus;
    if (req.body.paymentProvider) booking.paymentProvider = req.body.paymentProvider;
    if (req.body.paymentRef) booking.paymentRef = req.body.paymentRef;
    if (req.body.payableAmount !== undefined || req.body.estimatedFare !== undefined) {
      const updatedFare = Number(req.body.payableAmount ?? req.body.estimatedFare);
      if (!Number.isNaN(updatedFare) && updatedFare >= 0) {
        booking.estimatedFare = updatedFare;
        booking.payableAmount = updatedFare;
      }
    }

    await booking.save();
    return res.json({
      success: true,
      message: 'Booking status updated successfully.',
      data: formatBooking(booking),
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete a booking (Admin)
// @route   DELETE /api/bookings/:id
// @access  Private (Admin)
const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.',
      });
    }
    return res.json({
      success: true,
      message: 'Booking deleted successfully.',
      data: { id: req.params.id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createBooking,
  getBookingByRef,
  getBookings,
  updateBookingStatus,
  deleteBooking,
};
