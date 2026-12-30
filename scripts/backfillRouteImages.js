const { connectDB } = require('../config/db');
const Route = require('../models/Route');
const Vehicle = require('../models/Vehicle');

const run = async () => {
  await connectDB();
  const fleet = (await Vehicle.find({ isActive: { $ne: false } })).map((v) => v.toObject());
  const routes = await Route.find();

  let updated = 0;
  for (const rt of routes) {
    let changed = false;
    const nextPrices = (rt.vehiclePrices || []).map((vp) => {
      if (vp.imageUrl) return vp;
      const vpName = (vp.name || '').toLowerCase().trim();
      const vpType = (vp.type || '').toLowerCase().trim();
      const match =
        fleet.find((v) => (v.title || v.name || '').toLowerCase().trim() === vpName) ||
        fleet.find((v) => {
          const fn = (v.title || v.name || '').toLowerCase().trim();
          return vpName && fn && (fn.includes(vpName) || vpName.includes(fn));
        }) ||
        fleet.find(
          (v) =>
            (v.type || v.category || '').toLowerCase().trim() === vpType ||
            (vpType.includes('tempo') && (v.title || v.name || '').toLowerCase().includes('tempo'))
        );
      if (match?.imageUrl) {
        changed = true;
        return { ...vp.toObject(), imageUrl: match.imageUrl };
      }
      return vp;
    });
    if (changed) {
      rt.vehiclePrices = nextPrices;
      await rt.save();
      updated += 1;
    }
  }
  console.log(`DONE. Backfilled vehicle images on ${updated} routes.`);
  process.exit(0);
};

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
