const { connectDB } = require('../config/db');
const Route = require('../models/Route');

const KEEP_POPULAR = [
  'lucknow-to-kanpur-cab',
  'lucknow-to-ayodhya-cab',
  'lucknow-to-varanasi-cab',
  'delhi-to-agra-cab',
  'delhi-to-jaipur-cab',
  'delhi-to-chandigarh-cab',
  'delhi-to-haridwar-rishikesh-cab',
  'ayodhya-to-varanasi-cab',
  'mumbai-to-pune-cab',
  'bengaluru-to-mysore-cab',
];

const run = async () => {
  await connectDB();
  await Route.updateMany({}, { isPopular: false });
  const r = await Route.updateMany({ slug: { $in: KEEP_POPULAR } }, { isPopular: true });
  const popularCount = await Route.countDocuments({ isPopular: true });
  console.log(`DONE. Popular routes set: ${popularCount} (matched: ${r.matchedCount})`);
  process.exit(0);
};

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
