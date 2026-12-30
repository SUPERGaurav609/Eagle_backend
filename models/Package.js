const mongoose = require('mongoose');

const itineraryStepSchema = new mongoose.Schema(
  {
    day: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const packageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Package title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true,
    },
    pricePerPerson: {
      type: Number,
      default: 0,
    },
    startingPackagePrice: {
      type: Number,
      required: [true, 'Starting package price is required'],
    },
    discountPercent: {
      type: Number,
      default: 0,
    },
    imageUrl: {
      type: String,
      required: [true, 'Package image is required'],
      trim: true,
    },
    imageAlt: {
      type: String,
      default: 'EAGLE CABS Tour Package',
      trim: true,
    },
    summary: {
      type: String,
      default: '',
      trim: true,
    },
    highlights: {
      type: [String],
      default: [],
    },
    itinerary: {
      type: [itineraryStepSchema],
      default: [],
    },
    inclusions: {
      type: [String],
      default: [],
    },
    exclusions: {
      type: [String],
      default: [],
    },
    isTrending: {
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

module.exports = mongoose.model('Package', packageSchema);
