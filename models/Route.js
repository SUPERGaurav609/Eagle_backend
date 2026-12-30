const mongoose = require('mongoose');

const vehiclePriceSchema = new mongoose.Schema(
  {
    type: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const routeSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: [true, 'City name is required'],
      trim: true,
    },
    citySlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    origin: {
      type: String,
      required: [true, 'Origin is required'],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    distanceKm: {
      type: Number,
      default: 0,
    },
    estimatedDuration: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    vehiclePrices: {
      type: [vehiclePriceSchema],
      default: [],
    },
    isPopular: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Route', routeSchema);
