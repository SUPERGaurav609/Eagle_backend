const { connectDB } = require('../config/db');
const City = require('../models/City');
const Route = require('../models/Route');

const SAMPLE_CITIES = [
  { name: 'Lucknow', slug: 'lucknow', state: 'Uttar Pradesh', cabsAvailable: '160+ Cabs', tagline: 'City of Nawabs & Ayodhya Tours' },
  { name: 'Delhi', slug: 'delhi', state: 'Delhi NCR', cabsAvailable: '420+ Cabs', tagline: 'Airport, Local & Outstation Hub' },
  { name: 'Agra', slug: 'agra', state: 'Uttar Pradesh', cabsAvailable: '140+ Cabs', tagline: 'Taj Express & Same-Day Trips' },
  { name: 'Jaipur', slug: 'jaipur', state: 'Rajasthan', cabsAvailable: '180+ Cabs', tagline: 'Pink City & Heritage Tours' },
  { name: 'Chandigarh', slug: 'chandigarh', state: 'Punjab / Haryana', cabsAvailable: '210+ Cabs', tagline: 'Gateway to Himachal' },
];

const SAMPLE_ROUTES = [
  {
    city: 'Lucknow',
    citySlug: 'lucknow',
    origin: 'Lucknow',
    destination: 'Kanpur',
    slug: 'lucknow-to-kanpur-cab',
    distanceKm: 90,
    estimatedDuration: '2 hrs',
    description: 'Smooth AC cab service from Lucknow to Kanpur with verified chauffeurs and instant pickup.',
    vehiclePrices: [
      { type: 'Sedan', name: 'Swift Dzire', price: 1499 },
      { type: 'MPV', name: 'Maruti Ertiga', price: 1999 },
      { type: 'SUV', name: 'Innova Crysta', price: 2799 },
      { type: 'Tempo Traveller', name: '17 Seater Traveller', price: 5499 },
    ],
    isPopular: true,
    isActive: true,
  },
  {
    city: 'Lucknow',
    citySlug: 'lucknow',
    origin: 'Lucknow',
    destination: 'Ayodhya',
    slug: 'lucknow-to-ayodhya-cab',
    distanceKm: 135,
    estimatedDuration: '2.5 hrs',
    description: 'Direct Ram Mandir darshan cabs from Lucknow Airport & Railway Station with senior-friendly chauffeurs.',
    vehiclePrices: [
      { type: 'Sedan', name: 'Swift Dzire', price: 2199 },
      { type: 'MPV', name: 'Maruti Ertiga', price: 2899 },
      { type: 'SUV', name: 'Innova Crysta', price: 3799 },
      { type: 'Tempo Traveller', name: '17 Seater Traveller', price: 6999 },
    ],
    isPopular: true,
    isActive: true,
  },
  {
    city: 'Lucknow',
    citySlug: 'lucknow',
    origin: 'Lucknow',
    destination: 'Varanasi',
    slug: 'lucknow-to-varanasi-cab',
    distanceKm: 310,
    estimatedDuration: '5.5 hrs',
    description: 'Comfortable one-way and round-trip taxi from Lucknow to Kashi Vishwanath Corridor & Ganga Aarti.',
    vehiclePrices: [
      { type: 'Sedan', name: 'Swift Dzire', price: 3899 },
      { type: 'MPV', name: 'Maruti Ertiga', price: 4999 },
      { type: 'SUV', name: 'Innova Crysta', price: 6499 },
      { type: 'Tempo Traveller', name: '17 Seater Traveller', price: 11499 },
    ],
    isPopular: true,
    isActive: true,
  },
  {
    city: 'Lucknow',
    citySlug: 'lucknow',
    origin: 'Lucknow',
    destination: 'Haridwar',
    slug: 'lucknow-to-haridwar-cab',
    distanceKm: 510,
    estimatedDuration: '8.5 hrs',
    description: 'Safe long-distance AC cabs from Lucknow to Haridwar & Rishikesh with experienced highway drivers.',
    vehiclePrices: [
      { type: 'Sedan', name: 'Swift Dzire', price: 6299 },
      { type: 'MPV', name: 'Maruti Ertiga', price: 7999 },
      { type: 'SUV', name: 'Innova Crysta', price: 9999 },
      { type: 'Tempo Traveller', name: '17 Seater Traveller', price: 16999 },
    ],
    isPopular: true,
    isActive: true,
  },
  {
    city: 'Delhi',
    citySlug: 'delhi',
    origin: 'Delhi',
    destination: 'Agra',
    slug: 'delhi-to-agra-cab',
    distanceKm: 233,
    estimatedDuration: '3.5 hrs',
    description: 'Yamuna Expressway same-day Taj Mahal & Agra Fort cab service with transparent billing.',
    vehiclePrices: [
      { type: 'Sedan', name: 'Swift Dzire', price: 2999 },
      { type: 'MPV', name: 'Maruti Ertiga', price: 3899 },
      { type: 'SUV', name: 'Innova Crysta', price: 4999 },
      { type: 'Tempo Traveller', name: '17 Seater Traveller', price: 8999 },
    ],
    isPopular: true,
    isActive: true,
  },
  {
    city: 'Delhi',
    citySlug: 'delhi',
    origin: 'Delhi',
    destination: 'Jaipur',
    slug: 'delhi-to-jaipur-cab',
    distanceKm: 280,
    estimatedDuration: '4.5 hrs',
    description: 'Fast Delhi to Pink City Jaipur cabs via NE-4 Expressway with door-to-door pickup.',
    vehiclePrices: [
      { type: 'Sedan', name: 'Swift Dzire', price: 3499 },
      { type: 'MPV', name: 'Maruti Ertiga', price: 4499 },
      { type: 'SUV', name: 'Innova Crysta', price: 5999 },
      { type: 'Tempo Traveller', name: '17 Seater Traveller', price: 10499 },
    ],
    isPopular: true,
    isActive: true,
  },
  {
    city: 'Delhi',
    citySlug: 'delhi',
    origin: 'Delhi',
    destination: 'Chandigarh',
    slug: 'delhi-to-chandigarh-cab',
    distanceKm: 250,
    estimatedDuration: '4 hrs',
    description: 'Clean executive cabs from Delhi NCR / IGI Airport to Chandigarh via NH-44.',
    vehiclePrices: [
      { type: 'Sedan', name: 'Swift Dzire', price: 3299 },
      { type: 'MPV', name: 'Maruti Ertiga', price: 4299 },
      { type: 'SUV', name: 'Innova Crysta', price: 5499 },
      { type: 'Tempo Traveller', name: '17 Seater Traveller', price: 9499 },
    ],
    isPopular: true,
    isActive: true,
  },
  {
    city: 'Delhi',
    citySlug: 'delhi',
    origin: 'Delhi',
    destination: 'Haridwar / Rishikesh',
    slug: 'delhi-to-haridwar-rishikesh-cab',
    distanceKm: 240,
    estimatedDuration: '4.5 hrs',
    description: 'Spiritual getaway cabs via Meerut Expressway with zero hidden charges.',
    vehiclePrices: [
      { type: 'Sedan', name: 'Swift Dzire', price: 3199 },
      { type: 'MPV', name: 'Maruti Ertiga', price: 4199 },
      { type: 'SUV', name: 'Innova Crysta', price: 5299 },
      { type: 'Tempo Traveller', name: '17 Seater Traveller', price: 9299 },
    ],
    isPopular: true,
    isActive: true,
  },
];

const run = async () => {
  await connectDB();
  let citiesAdded = 0;
  for (const c of SAMPLE_CITIES) {
    const exists = await City.findOne({ slug: c.slug });
    if (!exists) {
      await City.create(c);
      citiesAdded += 1;
    }
  }
  let routesAdded = 0;
  for (const r of SAMPLE_ROUTES) {
    const exists = await Route.findOne({ slug: r.slug });
    if (!exists) {
      await Route.create(r);
      routesAdded += 1;
    }
  }
  console.log(`DONE. Cities added: ${citiesAdded}, Routes added: ${routesAdded}`);
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
