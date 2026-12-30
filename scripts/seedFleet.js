const { connectDB } = require('../config/db');
const Vehicle = require('../models/Vehicle');

const SAMPLE_FLEET = [
  {
    slug: 'maruti-swift-dzire-sedan',
    name: 'Maruti Swift Dzire',
    category: 'SEDAN',
    seats: 4,
    luggageCapacity: 3,
    fuelType: 'CNG / Petrol',
    transmission: 'Manual',
    ac: true,
    ratePerKm: 11,
    baseFare: 1500,
    driverAllowancePerDay: 300,
    local8Hr80KmRate: 1800,
    imageUrl: '/swift-dzire.png',
    imageAlt: 'Maruti Swift Dzire red sedan rental cab',
    features: ['Dual Airbags', 'GPS Tracked', 'USB Charging', 'First Aid Kit'],
    description: 'Economical, crisp, and fuel-efficient sedan perfect for airport runs and weekend city hops.',
    isFeatured: true,
    isActive: true,
  },
  {
    slug: 'maruti-ertiga-mpv',
    name: 'Maruti Ertiga ZXi+',
    category: 'MPV',
    seats: 6,
    luggageCapacity: 4,
    fuelType: 'CNG / Petrol',
    transmission: 'Manual',
    ac: true,
    ratePerKm: 15,
    baseFare: 2100,
    driverAllowancePerDay: 350,
    local8Hr80KmRate: 2400,
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Maruti Ertiga 6 seater MPV family cab',
    features: ['Rear AC Vents', 'Roof Carrier Option', 'Foldable 3rd Row', 'GPS Tracked'],
    description: 'Spacious 6-seater MPV balancing great legroom and affordable per-km outstation tariffs.',
    isFeatured: true,
    isActive: true,
  },
  {
    slug: 'toyota-innova-crysta-suv',
    name: 'Toyota Innova Crysta',
    category: 'SUV',
    seats: 7,
    luggageCapacity: 5,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    ac: true,
    ratePerKm: 19,
    baseFare: 2800,
    driverAllowancePerDay: 400,
    local8Hr80KmRate: 3200,
    imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Toyota Innova Crysta 7 seater SUV for highway tours',
    features: ['Captain Seats', 'Dual Zone AC', 'Hill Hold Control', 'Bottled Water'],
    description: 'India’s most trusted highway cruiser with unmatched suspension for hills and long-distance trips.',
    isFeatured: true,
    isActive: true,
  },
  {
    slug: 'force-urbania-tempo-traveller',
    name: 'Force Tempo Traveller (17 Seater)',
    category: 'VAN',
    seats: 17,
    luggageCapacity: 15,
    fuelType: 'Diesel',
    transmission: 'Manual',
    ac: true,
    ratePerKm: 24,
    baseFare: 4200,
    driverAllowancePerDay: 500,
    local8Hr80KmRate: 4800,
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Force 17 seater Tempo Traveller luxury tourist van',
    features: ['1x1 Pushback Maharaja Seats', 'LED TV & Music', 'Overhead Luggage', 'Reading Lamps'],
    description: 'Custom Maharaja-seat tempo traveller crafted for group pilgrimages, corporate offsites, and family weddings.',
    isFeatured: true,
    isActive: true,
  },
  {
    slug: 'ashok-leyland-luxury-mini-bus',
    name: 'Executive Mini Bus (26 Seater)',
    category: 'MINI BUS',
    seats: 26,
    luggageCapacity: 25,
    fuelType: 'Diesel',
    transmission: 'Manual',
    ac: true,
    ratePerKm: 34,
    baseFare: 6500,
    driverAllowancePerDay: 700,
    local8Hr80KmRate: 7500,
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80',
    imageAlt: '26 seater AC executive mini bus coach',
    features: ['Air Suspension', 'PA Microphone System', '2x2 Recliner Seats', 'Large Boot Bay'],
    description: 'Full-featured AC mini coach with air suspension for large delegations, wedding guests, and college tours.',
    isFeatured: false,
    isActive: true,
  },
  {
    slug: 'mercedes-benz-e-class-luxury',
    name: 'Mercedes-Benz E-Class',
    category: 'LUXURY CAR',
    seats: 4,
    luggageCapacity: 3,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    ac: true,
    ratePerKm: 55,
    baseFare: 7500,
    driverAllowancePerDay: 800,
    local8Hr80KmRate: 9500,
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Mercedes-Benz E-Class luxury chauffeur car',
    features: ['Uniformed Chauffeur', 'Nappa Leather Cabin', 'Ambient Lighting', 'Wi-Fi Hotspot'],
    description: 'Executive flagship sedan tailored for VIP airport arrivals, corporate CXOs, and luxury wedding entries.',
    isFeatured: true,
    isActive: true,
  },
  {
    slug: 'toyota-camry-hybrid-premium',
    name: 'Toyota Camry Hybrid',
    category: 'PREMIUM',
    seats: 4,
    luggageCapacity: 3,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    ac: true,
    ratePerKm: 28,
    baseFare: 4000,
    driverAllowancePerDay: 500,
    local8Hr80KmRate: 5200,
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Toyota Camry Hybrid premium executive sedan',
    features: ['Whisper Quiet Cabin', 'Rear Armrest Controls', 'Ventilated Seats', 'Chauffeur Attire'],
    description: 'Refined hybrid premium sedan offering near-silent highway cruising and executive rear seat comfort.',
    isFeatured: false,
    isActive: true,
  },
];

const run = async () => {
  await connectDB();
  let inserted = 0;
  for (const v of SAMPLE_FLEET) {
    const exists = await Vehicle.findOne({ slug: v.slug });
    if (!exists) {
      await Vehicle.create(v);
      inserted += 1;
      console.log(`Added: ${v.name}`);
    } else {
      console.log(`Skipped (already exists): ${v.name}`);
    }
  }
  const total = await Vehicle.countDocuments();
  console.log(`DONE. Inserted: ${inserted}, Total vehicles in DB: ${total}`);
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
