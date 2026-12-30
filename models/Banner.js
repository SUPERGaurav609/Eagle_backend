const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Banner title is required'],
      trim: true,
    },
    subtitle: {
      type: String,
      default: '',
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Banner image is required'],
      trim: true,
    },
    imageAlt: {
      type: String,
      default: 'EAGLE CABS Banner',
      trim: true,
    },
    ctaText: {
      type: String,
      default: 'Book Now',
      trim: true,
    },
    ctaLink: {
      type: String,
      default: '/packages',
      trim: true,
    },
    placement: {
      type: String,
      enum: ['hero', 'promo', 'fleet'],
      default: 'hero',
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Banner', bannerSchema);
