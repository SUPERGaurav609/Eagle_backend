const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingRef: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    serviceType: {
      type: String,
      default: 'outstation',
      trim: true,
    },
    tripSubType: {
      type: String,
      default: '',
      trim: true,
    },
    packageId: {
      type: String,
      default: '',
    },
    packageTitle: {
      type: String,
      default: '',
      trim: true,
    },
    bookingMode: {
      type: String,
      default: '',
      trim: true,
    },
    pickupLocation: {
      type: String,
      required: [true, 'Pickup location is required'],
      trim: true,
    },
    dropLocation: {
      type: String,
      default: '',
      trim: true,
    },
    pickupDate: {
      type: String,
      default: '',
      trim: true,
    },
    pickupTime: {
      type: String,
      default: '',
      trim: true,
    },
    vehicleCategory: {
      type: String,
      default: 'SEDAN',
      trim: true,
    },
    passengers: {
      type: Number,
      default: 4,
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    customerMobile: {
      type: String,
      required: [true, 'Customer mobile is required'],
      trim: true,
    },
    customerEmail: {
      type: String,
      default: '',
      trim: true,
    },
    additionalRequirements: {
      type: String,
      default: '',
      trim: true,
    },
    estimatedFare: {
      type: Number,
      default: 0,
    },
    payableAmount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'assigned', 'processing', 'started', 'completed', 'rejected', 'cancelled'],
      default: 'pending',
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded'],
      default: 'unpaid',
    },
    paymentProvider: {
      type: String,
      default: '',
    },
    paymentRef: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
