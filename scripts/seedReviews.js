const { connectDB } = require('../config/db');
const Review = require('../models/Review');

const SAMPLE_REVIEWS = [
  {
    customerName: 'Ankit Verma',
    city: 'New Delhi',
    rating: 5,
    comment: 'Booked an Innova Crysta for our Delhi–Agra–Jaipur family trip. Super clean car, polite driver, and zero hidden charges!',
    status: 'approved',
  },
  {
    customerName: 'Priya Sharma',
    city: 'Jaipur',
    rating: 5,
    comment: 'On-time airport pickup at 4 AM with live GPS tracking. Very safe experience for solo and family travel.',
    status: 'approved',
  },
  {
    customerName: 'Rohit Singh',
    city: 'Lucknow',
    rating: 5,
    comment: 'Our Ayodhya–Varanasi–Prayagraj yatra went so smoothly. Chauffeur was very respectful and helpful with senior citizens.',
    status: 'approved',
  },
  {
    customerName: 'Neha Gupta',
    city: 'Chandigarh',
    rating: 5,
    comment: 'Took a 17-seater Tempo Traveller for Shimla & Manali. Comfortable pushback seats and transparent billing throughout.',
    status: 'approved',
  },
  {
    customerName: 'Sandeep Patel',
    city: 'Mumbai',
    rating: 5,
    comment: 'Reliable corporate cab service with GST invoices on time. Best intercity cab partner we have used so far.',
    status: 'approved',
  },
  {
    customerName: 'Kavita Mehta',
    city: 'Dehradun',
    rating: 5,
    comment: 'Smooth hill driving to Mussoorie and Rishikesh. Clean AC cabin, great communication, and very reasonable fares.',
    status: 'approved',
  },
];

const run = async () => {
  await connectDB();
  const count = await Review.countDocuments();
  if (count > 0) {
    console.log(`Skipped: ${count} reviews already exist in DB.`);
    process.exit(0);
  }
  await Review.insertMany(SAMPLE_REVIEWS);
  console.log(`DONE. Seeded ${SAMPLE_REVIEWS.length} approved reviews.`);
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
