const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const Package = require('../models/Package');
const City = require('../models/City');
const RouteModel = require('../models/Route');
const Enquiry = require('../models/Enquiry');
const Review = require('../models/Review');
const DriverApplication = require('../models/DriverApplication');
const Banner = require('../models/Banner');
const Gallery = require('../models/Gallery');
const Faq = require('../models/Faq');

const getDashboardStats = async (req, res, next) => {
  try {
    const [
      bookings,
      totalVehicles,
      activeVehicles,
      totalPackages,
      activePackages,
      totalCities,
      activeCities,
      totalRoutes,
      popularRoutes,
      totalEnquiries,
      openEnquiries,
      totalReviews,
      pendingReviews,
      totalDrivers,
      pendingDrivers,
      totalBanners,
      totalGallery,
      totalFaqs,
      recentEnquiriesRaw,
    ] = await Promise.all([
      Booking.find({}).sort({ createdAt: -1 }).lean(),
      Vehicle.countDocuments({}),
      Vehicle.countDocuments({ isActive: { $ne: false } }),
      Package.countDocuments({}),
      Package.countDocuments({ isActive: { $ne: false } }),
      City.countDocuments({}),
      City.countDocuments({ isActive: { $ne: false } }),
      RouteModel.countDocuments({}),
      RouteModel.countDocuments({ isPopular: true }),
      Enquiry.countDocuments({}),
      Enquiry.countDocuments({ status: { $in: ['new', 'open', 'pending'] } }),
      Review.countDocuments({}),
      Review.countDocuments({ status: 'pending' }),
      DriverApplication.countDocuments({}),
      DriverApplication.countDocuments({ status: 'pending' }),
      Banner.countDocuments({}),
      Gallery.countDocuments({}),
      Faq.countDocuments({}),
      Enquiry.find({}).sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    const statusCounts = {
      pending: 0,
      confirmed: 0,
      assigned: 0,
      processing: 0,
      started: 0,
      completed: 0,
      rejected: 0,
      cancelled: 0,
    };

    const typeCounts = {
      packages: 0,
      fleet: 0,
      routes: 0,
      trips: 0,
    };

    let totalRevenue = 0;

    // Build last 7 days buckets
    const today = new Date();
    const dayBuckets = [];
    const dayMap = {};
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' });
      const bucket = { date: key, label, bookings: 0, revenue: 0 };
      dayBuckets.push(bucket);
      dayMap[key] = bucket;
    }

    bookings.forEach((b) => {
      const st = (b.status || 'pending').toLowerCase();
      if (statusCounts[st] !== undefined) statusCounts[st] += 1;

      const fare = Number(b.payableAmount || b.estimatedFare || 0);
      if (st !== 'cancelled' && st !== 'rejected') {
        totalRevenue += fare;
      }

      const isPkg = b.serviceType === 'packages' || Boolean(b.packageTitle);
      const isRoute = !isPkg && /^Route:/i.test(b.additionalRequirements || '');
      const isFleet =
        !isPkg &&
        !isRoute &&
        (b.serviceType === 'fleet' || /^Vehicle:/i.test(b.additionalRequirements || ''));

      if (isPkg) typeCounts.packages += 1;
      else if (isRoute) typeCounts.routes += 1;
      else if (isFleet) typeCounts.fleet += 1;
      else typeCounts.trips += 1;

      if (b.createdAt) {
        const key = new Date(b.createdAt).toISOString().slice(0, 10);
        if (dayMap[key]) {
          dayMap[key].bookings += 1;
          if (st !== 'cancelled' && st !== 'rejected') {
            dayMap[key].revenue += fare;
          }
        }
      }
    });

    const recentBookings = bookings.slice(0, 7).map((b) => ({
      id: b._id.toString(),
      bookingRef: b.bookingRef,
      customerName: b.customerName,
      customerMobile: b.customerMobile,
      serviceType: b.serviceType,
      packageTitle: b.packageTitle || '',
      pickupLocation: b.pickupLocation,
      dropLocation: b.dropLocation || '',
      pickupDate: b.pickupDate || '',
      payableAmount: Number(b.payableAmount || b.estimatedFare || 0),
      status: b.status || 'pending',
      createdAt: b.createdAt,
    }));

    const recentEnquiries = recentEnquiriesRaw.map((e) => ({
      id: e._id.toString(),
      name: e.name,
      phone: e.phone || e.mobile || '',
      type: e.type || 'contact',
      status: e.status || 'new',
      createdAt: e.createdAt,
    }));

    return res.json({
      success: true,
      data: {
        summary: {
          totalBookings: bookings.length,
          pendingBookings: statusCounts.pending,
          confirmedBookings: statusCounts.confirmed,
          completedBookings: statusCounts.completed,
          totalRevenue,
          totalVehicles,
          activeVehicles,
          totalPackages,
          activePackages,
          totalCities,
          activeCities,
          totalRoutes,
          popularRoutes,
          totalEnquiries,
          openEnquiries,
          totalReviews,
          pendingReviews,
          totalDrivers,
          pendingDrivers,
          totalBanners,
          totalGallery,
          totalFaqs,
        },
        bookingsByType: [
          { key: 'packages', label: 'Tour Packages', count: typeCounts.packages, color: '#0F2744' },
          { key: 'fleet', label: 'Fleet Cabs', count: typeCounts.fleet, color: '#1B4978' },
          { key: 'routes', label: 'City Routes', count: typeCounts.routes, color: '#C8962E' },
          { key: 'trips', label: 'Trip Widget', count: typeCounts.trips, color: '#10B981' },
        ],
        bookingsByStatus: Object.entries(statusCounts).map(([status, count]) => ({
          status,
          count,
        })),
        dailyTrend: dayBuckets,
        recentBookings,
        recentEnquiries,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { getDashboardStats };
