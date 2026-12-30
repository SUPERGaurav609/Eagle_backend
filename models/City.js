const mongoose = require('mongoose');

const citySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'City name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    state: {
      type: String,
      default: 'India',
      trim: true,
    },
    cabsAvailable: {
      type: String,
      default: '100+ Cabs',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'Local & Outstation Hub',
      trim: true,
    },
    imageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    blogContent: {
      type: String,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('City', citySchema);
