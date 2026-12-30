const Admin = require('../models/Admin');

const ensureDefaultAdmin = async () => {
  try {
    const count = await Admin.countDocuments();
    if (count > 0) return;

    const email = (process.env.ADMIN_EMAIL || 'admin@eaglecabs.in').toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD || 'Eagle@2026';

    await Admin.create({
      name: process.env.ADMIN_NAME || 'Rajesh Kumar',
      email,
      password,
      phone: process.env.ADMIN_PHONE || '+91 98765 43210',
      address: process.env.ADMIN_ADDRESS || '104, Horizon Trade Centre, New Delhi',
      photo: process.env.ADMIN_PHOTO || '',
      role: 'Super Admin',
    });

    console.log(`Default admin auto-created: ${email}`);
  } catch (err) {
    console.error('Failed to auto-create default admin:', err.message);
  }
};

module.exports = { ensureDefaultAdmin };
