const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Vehicle title is required'],
      trim: true,
    },
    type: {
      type: String,
      trim: true,
    },
    pricePerKm: {
      type: Number,
      required: [true, 'Price per km is required'],
    },
    message: {
      type: String,
      default: '',
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Vehicle image is required'],
      trim: true,
    },
    features: {
      type: [String],
      default: ['Dual Airbags', 'GPS Tracked', 'USB Charging', 'First Aid Kit'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, strict: false }
);

module.exports = mongoose.model('Vehicle', vehicleSchema);
