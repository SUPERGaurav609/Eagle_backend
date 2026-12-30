const { connectDB } = require('../config/db');
const Faq = require('../models/Faq');

const SAMPLE_FAQS = [
  {
    question: 'How do I book an outstation cab or tour package with EAGLE CABS?',
    answer: 'Use the instant booking widget at the top of the page, choose your service tab (Outstation, Local Taxi, Packages, Local, or Airport), check your live fare estimate, and confirm online or via WhatsApp.',
    order: 1,
    isActive: true,
  },
  {
    question: 'Are toll taxes, state taxes, and parking included in the fare?',
    answer: 'Our fare summary clearly breaks down Base Fare, Driver Allowance, and GST. Depending on the selected package, tolls and state taxes are either all-inclusive or billed strictly at actual FASTag receipts.',
    order: 2,
    isActive: true,
  },
  {
    question: 'Can I modify or cancel my booking after confirmation?',
    answer: 'Yes! Free cancellation or rescheduling is available up to 12 hours before pickup. Contact our 24x7 support desk with your Booking Reference ID.',
    order: 3,
    isActive: true,
  },
  {
    question: 'Are EAGLE CABS drivers verified for night & family travel?',
    answer: 'Every EAGLE CABS chauffeur undergoes police verification, commercial license validation, defensive driving checks, and real-time GPS trip tracking.',
    order: 4,
    isActive: true,
  },
  {
    question: 'Do you offer GST invoices for corporate & business travel?',
    answer: 'Yes, 100% GST-compliant tax invoices are automatically generated and emailed after trip completion for corporate reimbursements.',
    order: 5,
    isActive: true,
  },
];

const run = async () => {
  await connectDB();
  const count = await Faq.countDocuments();
  if (count > 0) {
    console.log(`Skipped: ${count} FAQs already exist in DB.`);
    process.exit(0);
  }
  await Faq.insertMany(SAMPLE_FAQS);
  console.log(`DONE. Seeded ${SAMPLE_FAQS.length} FAQs.`);
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
