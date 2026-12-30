const mongoose = require('mongoose');

const driverApplicationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
    },
    email: {
      type: String,
      default: '',
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'Base city is required'],
      trim: true,
    },
    vehicleModel: {
      type: String,
      default: '',
      trim: true,
    },
    licenseNumber: {
      type: String,
      default: '',
      trim: true,
    },
    experienceYears: {
      type: Number,
      default: 0,
    },
    message: {
      type: String,
      required: [true, 'Permit type / availability is required'],
      trim: true,
    },
    driverImage: {
      type: String,
      required: [true, 'Driver photo is required'],
      trim: true,
    },
    vehicleImage: {
      type: String,
      required: [true, 'Vehicle photo is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DriverApplication', driverApplicationSchema);
