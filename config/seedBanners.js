const Banner = require('../models/Banner');

const DEFAULT_HERO_BANNERS = [
  {
    title: 'Innova Crysta Family Mountain Tour',
    subtitle: 'Safe, sanitized SUV rentals across India',
    imageUrl: '/image.png',
    imageAlt: 'EAGLE CABS Toyota Innova Crysta family tour',
    ctaText: 'Book Now',
    ctaLink: '/fleet',
    placement: 'hero',
    order: 1,
    isActive: true,
  },
  {
    title: 'Explore the World with Eagle Cabs',
    subtitle: 'Luxury coach & curated Taj Mahal tour packages',
    imageUrl: '/image%20copy.png',
    imageAlt: 'Explore the World with Eagle Cabs — Luxury Bus & Tour Packages',
    ctaText: 'View Packages',
    ctaLink: '/packages',
    placement: 'hero',
    order: 2,
    isActive: true,
  },
  {
    title: 'Explore the Spiritual City Ayodhya',
    subtitle: '24/7 comfortable pilgrimage cab services',
    imageUrl: '/image%20copy%202.png',
    imageAlt: 'Explore the Spiritual City Ayodhya with Eagle Cabs 24/7',
    ctaText: 'Book Now',
    ctaLink: '/routes',
    placement: 'hero',
    order: 3,
    isActive: true,
  },
  {
    title: 'Explore the Royal City Lucknow',
    subtitle: 'Outstation & heritage city cabs with verified chauffeurs',
    imageUrl: '/image%20copy%203.png',
    imageAlt: 'EAGLE CABS Outstation & Tour Travel Banner',
    ctaText: 'Book Now',
    ctaLink: '/routes',
    placement: 'hero',
    order: 4,
    isActive: true,
  },
];

const ensureDefaultBanners = async () => {
  try {
    const count = await Banner.countDocuments();
    if (count > 0) return;
    await Banner.insertMany(DEFAULT_HERO_BANNERS);
    console.log(`Default hero banners auto-seeded (${DEFAULT_HERO_BANNERS.length})`);
  } catch (err) {
    console.error('Failed to seed default banners:', err.message);
  }
};

module.exports = { ensureDefaultBanners };
