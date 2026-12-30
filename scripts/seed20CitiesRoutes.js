const { connectDB } = require('../config/db');
const City = require('../models/City');
const Route = require('../models/Route');
const Vehicle = require('../models/Vehicle');

const slugify = (text = '') =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const CITIES_20 = [
  { name: 'Lucknow', state: 'Uttar Pradesh', cabsAvailable: '160+ Cabs', tagline: 'City of Nawabs & Ayodhya Hub' },
  { name: 'Delhi', state: 'Delhi NCR', cabsAvailable: '420+ Cabs', tagline: 'Airport, Local & Outstation Hub' },
  { name: 'Agra', state: 'Uttar Pradesh', cabsAvailable: '140+ Cabs', tagline: 'Taj Express & Same-Day Trips' },
  { name: 'Jaipur', state: 'Rajasthan', cabsAvailable: '180+ Cabs', tagline: 'Pink City & Heritage Tours' },
  { name: 'Chandigarh', state: 'Punjab / Haryana', cabsAvailable: '210+ Cabs', tagline: 'Gateway to Himachal' },
  { name: 'Ayodhya', state: 'Uttar Pradesh', cabsAvailable: '130+ Cabs', tagline: 'Ram Mandir Pilgrimage Cabs' },
  { name: 'Varanasi', state: 'Uttar Pradesh', cabsAvailable: '145+ Cabs', tagline: 'Kashi Vishwanath & Ganga Aarti' },
  { name: 'Prayagraj', state: 'Uttar Pradesh', cabsAvailable: '115+ Cabs', tagline: 'Triveni Sangam & Kumbh Hub' },
  { name: 'Kanpur', state: 'Uttar Pradesh', cabsAvailable: '125+ Cabs', tagline: 'Industrial & Highway Cab Hub' },
  { name: 'Dehradun', state: 'Uttarakhand', cabsAvailable: '135+ Cabs', tagline: 'Mussoorie & Char Dham Gateway' },
  { name: 'Haridwar', state: 'Uttarakhand', cabsAvailable: '120+ Cabs', tagline: 'Har Ki Pauri & Yatra Cabs' },
  { name: 'Rishikesh', state: 'Uttarakhand', cabsAvailable: '110+ Cabs', tagline: 'Yoga Capital & Adventure Hub' },
  { name: 'Shimla', state: 'Himachal Pradesh', cabsAvailable: '105+ Cabs', tagline: 'Queen of Hills & Kufri Tours' },
  { name: 'Manali', state: 'Himachal Pradesh', cabsAvailable: '115+ Cabs', tagline: 'Solang Valley & Atal Tunnel' },
  { name: 'Amritsar', state: 'Punjab', cabsAvailable: '130+ Cabs', tagline: 'Golden Temple & Wagah Border' },
  { name: 'Udaipur', state: 'Rajasthan', cabsAvailable: '100+ Cabs', tagline: 'City of Lakes & Wedding Fleet' },
  { name: 'Jodhpur', state: 'Rajasthan', cabsAvailable: '95+ Cabs', tagline: 'Blue City & Mehrangarh Tours' },
  { name: 'Mumbai', state: 'Maharashtra', cabsAvailable: '350+ Cabs', tagline: 'Corporate & Lonavala/Pune Cabs' },
  { name: 'Pune', state: 'Maharashtra', cabsAvailable: '240+ Cabs', tagline: 'Expressway & Mahabaleshwar' },
  { name: 'Bengaluru', state: 'Karnataka', cabsAvailable: '290+ Cabs', tagline: 'Tech Park & Mysore/Coorg Cabs' },
];

const ROUTES_20 = [
  { city: 'Lucknow', origin: 'Lucknow', destination: 'Kanpur', distanceKm: 90, estimatedDuration: '2 hrs', description: 'Fast and sanitized AC cab service from Lucknow to Kanpur with door-to-door pickup and zero hidden charges.' },
  { city: 'Delhi', origin: 'Delhi', destination: 'Agra', distanceKm: 233, estimatedDuration: '3.5 hrs', description: 'Smooth Yamuna Expressway ride from Delhi NCR & IGI Airport to Taj Mahal and Agra Fort.' },
  { city: 'Agra', origin: 'Agra', destination: 'Jaipur', distanceKm: 240, estimatedDuration: '4.5 hrs', description: 'Golden Triangle highway cab from Agra to Pink City Jaipur with optional Fatehpur Sikri stopover.' },
  { city: 'Jaipur', origin: 'Jaipur', destination: 'Udaipur', distanceKm: 395, estimatedDuration: '6.5 hrs', description: 'Scenic royal Rajasthan road trip from Jaipur to City of Lakes Udaipur in clean AC sedans and SUVs.' },
  { city: 'Chandigarh', origin: 'Chandigarh', destination: 'Shimla', distanceKm: 115, estimatedDuration: '3.5 hrs', description: 'Hill-certified chauffeurs for comfortable ascent from Chandigarh to Shimla Mall Road & Kufri.' },
  { city: 'Ayodhya', origin: 'Ayodhya', destination: 'Varanasi', distanceKm: 220, estimatedDuration: '4.5 hrs', description: 'Seamless spiritual darshan cab connecting Ram Janmabhoomi Ayodhya to Kashi Vishwanath Varanasi.' },
  { city: 'Varanasi', origin: 'Varanasi', destination: 'Prayagraj', distanceKm: 125, estimatedDuration: '2.5 hrs', description: 'Comfortable one-way and same-day return taxis from Varanasi to Triveni Sangam Prayagraj.' },
  { city: 'Prayagraj', origin: 'Prayagraj', destination: 'Lucknow', distanceKm: 205, estimatedDuration: '4 hrs', description: 'Punctual intercity cab from Prayagraj Junction & Airport directly to Lucknow.' },
  { city: 'Kanpur', origin: 'Kanpur', destination: 'Delhi', distanceKm: 495, estimatedDuration: '7.5 hrs', description: 'Expressway highway cabs from Kanpur to Delhi NCR with experienced long-distance chauffeurs.' },
  { city: 'Dehradun', origin: 'Dehradun', destination: 'Mussoorie', distanceKm: 35, estimatedDuration: '1.5 hrs', description: 'Quick and scenic hill transfer from Jolly Grant Airport / Dehradun Station to Mussoorie.' },
  { city: 'Haridwar', origin: 'Haridwar', destination: 'Rishikesh', distanceKm: 25, estimatedDuration: '45 mins', description: 'Easy point-to-point cab between Har Ki Pauri Haridwar and Ram Jhula Rishikesh.' },
  { city: 'Rishikesh', origin: 'Rishikesh', destination: 'Dehradun', distanceKm: 45, estimatedDuration: '1 hr', description: 'Reliable airport and railway station drops from Rishikesh to Dehradun.' },
  { city: 'Shimla', origin: 'Shimla', destination: 'Manali', distanceKm: 250, estimatedDuration: '7.5 hrs', description: 'Breathtaking Himalayan drive through Kullu Valley and Beas river stretches from Shimla to Manali.' },
  { city: 'Manali', origin: 'Manali', destination: 'Chandigarh', distanceKm: 310, estimatedDuration: '8 hrs', description: 'Safe downhill AC SUV and Tempo Traveller return transfers from Manali to Chandigarh Airport.' },
  { city: 'Amritsar', origin: 'Amritsar', destination: 'Chandigarh', distanceKm: 230, estimatedDuration: '4 hrs', description: 'Smooth GT Road cab service from Golden Temple Amritsar to Chandigarh.' },
  { city: 'Udaipur', origin: 'Udaipur', destination: 'Jodhpur', distanceKm: 250, estimatedDuration: '4.5 hrs', description: 'Comfortable Rajasthan cab from Udaipur to Blue City Jodhpur via Ranakpur Jain Temple.' },
  { city: 'Jodhpur', origin: 'Jodhpur', destination: 'Jaisalmer', distanceKm: 285, estimatedDuration: '5 hrs', description: 'Desert highway taxi from Jodhpur to Jaisalmer Golden Fort and Sam Sand Dunes.' },
  { city: 'Mumbai', origin: 'Mumbai', destination: 'Pune', distanceKm: 150, estimatedDuration: '3 hrs', description: '24x7 Mumbai Airport to Pune cabs via Mumbai-Pune Expressway with instant confirmation.' },
  { city: 'Pune', origin: 'Pune', destination: 'Mahabaleshwar', distanceKm: 120, estimatedDuration: '3 hrs', description: 'Weekend hill retreat cab from Pune to Mahabaleshwar & Panchgani with flexible sightseeing stops.' },
  { city: 'Bengaluru', origin: 'Bengaluru', destination: 'Mysore', distanceKm: 145, estimatedDuration: '3 hrs', description: 'Fast Bengaluru-Mysore Expressway ride for families, tourists, and business travellers.' },
];

const run = async () => {
  await connectDB();

  const fleetDocs = await Vehicle.find({ isActive: { $ne: false } });
  const buildPrices = (distanceKm) =>
    fleetDocs.map((v) => {
      const raw = v.toObject();
      const rate = Number(raw.pricePerKm ?? raw.ratePerKm ?? 12);
      return {
        type: raw.type || raw.category || 'Sedan',
        name: raw.title || raw.name || 'Cab',
        price: Math.round(distanceKm * rate),
        imageUrl: raw.imageUrl || '',
      };
    });

  let citiesAdded = 0;
  for (const c of CITIES_20) {
    const slug = slugify(c.name);
    const exists = await City.findOne({ slug });
    if (!exists) {
      await City.create({ ...c, slug, isActive: true });
      citiesAdded += 1;
    }
  }

  let routesAdded = 0;
  for (const r of ROUTES_20) {
    const slug = slugify(`${r.origin}-to-${r.destination}-cab`);
    const exists = await Route.findOne({ slug });
    if (!exists) {
      await Route.create({
        city: r.city,
        citySlug: slugify(r.city),
        origin: r.origin,
        destination: r.destination,
        slug,
        distanceKm: r.distanceKm,
        estimatedDuration: r.estimatedDuration,
        description: r.description,
        vehiclePrices: buildPrices(r.distanceKm),
        isPopular: true,
        isActive: true,
      });
      routesAdded += 1;
    }
  }

  const totalCities = await City.countDocuments();
  const totalRoutes = await Route.countDocuments();
  console.log(`DONE. Cities added: ${citiesAdded} (Total: ${totalCities}), Routes added: ${routesAdded} (Total: ${totalRoutes})`);
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
