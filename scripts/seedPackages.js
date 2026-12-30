const { connectDB } = require('../config/db');
const Package = require('../models/Package');

const SAMPLE_PACKAGES = [
  {
    title: 'Golden Triangle Royal Circuit',
    slug: 'golden-triangle-delhi-agra-jaipur',
    destination: 'Delhi • Agra • Jaipur',
    duration: '5 Days / 4 Nights',
    pricePerPerson: 9499,
    startingPackagePrice: 18999,
    discountPercent: 15,
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Taj Mahal at sunrise in Agra Golden Triangle Tour',
    summary:
      'Explore India’s iconic heritage trio with private AC cab, sunrise Taj Mahal visit, Amber Fort, and verified guide support.',
    highlights: [
      'Private AC Sedan / Innova Crysta throughout',
      'Sunrise Taj Mahal & Agra Fort guided tour',
      'Fatehpur Sikri en-route stopover',
      'Jaipur City Palace, Hawa Mahal & Amber Fort',
    ],
    itinerary: [
      { day: 1, title: 'Delhi Arrival & Sightseeing', description: 'Pickup from airport/station, visit Qutub Minar, India Gate & Lotus Temple.' },
      { day: 2, title: 'Delhi to Agra via Yamuna Expressway', description: 'Smooth expressway drive and sunset view from Mehtab Bagh.' },
      { day: 3, title: 'Taj Mahal Sunrise & Drive to Jaipur', description: 'Visit Taj Mahal & Agra Fort, stop at Fatehpur Sikri, arrive in Jaipur.' },
      { day: 4, title: 'Jaipur Royal Heritage Tour', description: 'Amber Fort, Jal Mahal, Hawa Mahal & Jantar Mantar.' },
      { day: 5, title: 'Jaipur to Delhi Return Drop', description: 'Morning shopping followed by comfortable return drop.' },
    ],
    inclusions: ['Private AC Vehicle', 'All Tolls, State Tax & Parking', 'Driver Allowance', 'Sightseeing as per itinerary'],
    exclusions: ['Monument Entry Tickets', 'Hotel & Meals', 'Personal Expenses'],
    isTrending: true,
    isActive: true,
  },
  {
    title: 'Shimla – Manali Himalayan Escape',
    slug: 'shimla-manali-himachal-retreat',
    destination: 'Shimla • Kufri • Manali • Solang',
    duration: '6 Days / 5 Nights',
    pricePerPerson: 11999,
    startingPackagePrice: 23999,
    discountPercent: 10,
    imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Snow-covered mountains and pine valleys of Manali Himachal',
    summary:
      'Breathe crisp pine air across Shimla Ridge, Kullu Valley rafting stretches, Solang snow point, and Atal Tunnel.',
    highlights: [
      'Hill-certified experienced chauffeur',
      'Kufri & Mall Road excursion',
      'Solang Valley & Atal Tunnel day trip',
      'Kullu Shawl Factory & Beas riverside halt',
    ],
    itinerary: [
      { day: 1, title: 'Delhi / Chandigarh to Shimla', description: 'Scenic ascent through Parwanoo timber trail to Shimla.' },
      { day: 2, title: 'Kufri & Shimla Local Tour', description: 'Jakhoo Temple, Kufri Fun World, and evening Mall Road walk.' },
      { day: 3, title: 'Shimla to Manali via Kullu', description: 'Drive along Pandoh Dam and Beas River valley to Manali.' },
      { day: 4, title: 'Solang Valley & Atal Tunnel', description: 'Adventure snow sports and scenic tunnel crossing.' },
      { day: 5, title: 'Manali Local Sightseeing', description: 'Hadimba Devi Temple, Tibetan Monastery & Old Manali.' },
      { day: 6, title: 'Return Journey to Chandigarh / Delhi', description: 'Safe drop at airport or railway station.' },
    ],
    inclusions: ['Hill-experienced driver', 'AC Sedan/SUV', 'Fuel & Toll Taxes', 'Pickup & Drop'],
    exclusions: ['Rohtang Permit Fee', 'Adventure Activities', 'Hotel Accommodation'],
    isTrending: true,
    isActive: true,
  },
  {
    title: 'Haridwar – Rishikesh – Mussoorie',
    slug: 'rishikesh-haridwar-mussoorie-escape',
    destination: 'Haridwar • Rishikesh • Mussoorie',
    duration: '4 Days / 3 Nights',
    pricePerPerson: 7999,
    startingPackagePrice: 15499,
    discountPercent: 12,
    imageUrl: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Ganga river bank and Himalayan foothills in Rishikesh',
    summary:
      'Spiritual Ganga Aarti at Har Ki Pauri, Lakshman Jhula cafes, and misty Kempty Falls in the Queen of Hills.',
    highlights: [
      'Evening Ganga Aarti drop & pickup',
      'Ram Jhula, Triveni Ghat & Beatles Ashram',
      'Mussoorie Gun Hill & Camel Back Road',
      'Kempty Falls & Lal Tibba viewpoints',
    ],
    itinerary: [
      { day: 1, title: 'Delhi to Haridwar & Rishikesh', description: 'Drive via Meerut Expressway; attend evening Ganga Aarti.' },
      { day: 2, title: 'Rishikesh & Drive to Mussoorie', description: 'Morning riverfront visit, then ascend to Mussoorie.' },
      { day: 3, title: 'Mussoorie Sightseeing', description: 'Kempty Falls, Company Garden, Gun Hill & Mall Road.' },
      { day: 4, title: 'Mussoorie to Delhi Drop', description: 'Comfortable afternoon return drop.' },
    ],
    inclusions: ['Sanitized AC Cab', 'State Entry & Green Tax', 'Driver Bata', 'Flexible photo stops'],
    exclusions: ['Ropeway / Boating Tickets', 'Meals & Stay'],
    isTrending: true,
    isActive: true,
  },
  {
    title: 'Royal Rajasthan Heritage Tour',
    slug: 'udaipur-jodhpur-jaisalmer-rajasthan',
    destination: 'Udaipur • Jodhpur • Jaisalmer',
    duration: '7 Days / 6 Nights',
    pricePerPerson: 14999,
    startingPackagePrice: 28999,
    discountPercent: 10,
    imageUrl: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Amber and golden sandstone palace architecture in Rajasthan',
    summary:
      'Lakes of Udaipur, Blue City forts of Jodhpur, and golden Sam Sand Dunes desert camp transfers.',
    highlights: [
      'City Palace & Lake Pichola sunset points',
      'Mehrangarh Fort & Umaid Bhawan drive',
      'Jaisalmer Golden Fort & Sam Dunes drop',
      'Dedicated chauffeur for desert highways',
    ],
    itinerary: [
      { day: 1, title: 'Udaipur Arrival & Lake Pichola', description: 'Airport pickup and evening boat ride point transfer.' },
      { day: 2, title: 'Udaipur Palaces & Gardens', description: 'City Palace, Saheliyon Ki Bari & Sajjangarh.' },
      { day: 3, title: 'Udaipur to Jodhpur via Ranakpur', description: 'En-route Jain Temple visit and arrival in Blue City.' },
      { day: 4, title: 'Jodhpur Fort Tour', description: 'Mehrangarh Fort, Jaswant Thada & Clock Tower.' },
      { day: 5, title: 'Jodhpur to Jaisalmer Dunes', description: 'Drive to Sam Sand Dunes for camel safari.' },
      { day: 6, title: 'Jaisalmer Fort & Havelis', description: 'Sonar Quila, Patwon Ki Haveli & Gadisar Lake.' },
      { day: 7, title: 'Jaisalmer Departure Drop', description: 'Drop at airport or railway station.' },
    ],
    inclusions: ['Private AC Cab', 'All Rajasthan State Taxes & Tolls', 'Chauffeur Accommodation'],
    exclusions: ['Desert Camp & Camel Safari', 'Monument Tickets'],
    isTrending: true,
    isActive: true,
  },
  {
    title: 'Ayodhya – Varanasi – Prayagraj Yatra',
    slug: 'ayodhya-varanasi-prayagraj-spiritual-tour',
    destination: 'Lucknow • Ayodhya • Varanasi',
    duration: '4 Days / 3 Nights',
    pricePerPerson: 7499,
    startingPackagePrice: 14999,
    discountPercent: 15,
    imageUrl: '/image%20copy%202.png',
    imageAlt: 'Ayodhya Ram Mandir and Varanasi Ganga Aarti cab tour package',
    summary:
      'Seamless spiritual darshan covering Ram Janmabhoomi Ayodhya, Triveni Sangam Prayagraj, and Kashi Vishwanath Corridor.',
    highlights: [
      'Private AC Dzire / Innova Crysta with senior-friendly chauffeur',
      'Ayodhya Ram Mandir & Hanumangarhi darshan drop',
      'Prayagraj Triveni Sangam morning visit',
      'Kashi Vishwanath & Dashashwamedh Ganga Aarti',
    ],
    itinerary: [
      { day: 1, title: 'Lucknow Pickup & Ayodhya Darshan', description: 'Pickup from Lucknow, drive to Ayodhya, evening Saryu Aarti.' },
      { day: 2, title: 'Ayodhya to Prayagraj & Varanasi', description: 'Morning darshan, drive via Triveni Sangam to Varanasi.' },
      { day: 3, title: 'Kashi Vishwanath & Sarnath', description: 'Temple visit, Sarnath stupa & evening Ganga Aarti.' },
      { day: 4, title: 'Varanasi / Lucknow Drop', description: 'Comfortable drop at airport or railway station.' },
    ],
    inclusions: ['Private AC Vehicle', 'All Tolls & State Taxes', 'Driver Allowance', '24x7 Support'],
    exclusions: ['Temple VIP Passes', 'Boating & Hotel Stay'],
    isTrending: true,
    isActive: true,
  },
];

const run = async () => {
  await connectDB();
  let inserted = 0;
  for (const pkg of SAMPLE_PACKAGES) {
    const exists = await Package.findOne({ slug: pkg.slug });
    if (!exists) {
      await Package.create(pkg);
      inserted += 1;
      console.log(`Added: ${pkg.title}`);
    } else {
      console.log(`Skipped (already exists): ${pkg.title}`);
    }
  }
  const total = await Package.countDocuments();
  console.log(`DONE. Inserted: ${inserted}, Total packages in DB: ${total}`);
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
