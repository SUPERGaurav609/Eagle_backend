const readline = require('readline');
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const Admin = require('../models/Admin');

const ask = (rl, question, fallback = '') =>
  new Promise((resolve) => {
    const suffix = fallback ? ` (${fallback})` : '';
    rl.question(`${question}${suffix}: `, (answer) => {
      resolve(answer.trim() || fallback);
    });
  });

const run = async () => {
  await connectDB();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    console.log('\n--- EAGLE CABS Admin Registration Script ---\n');

    const useDefaults = process.argv.includes('--defaults');
    const name = useDefaults
      ? process.env.ADMIN_NAME || 'Rajesh Kumar'
      : await ask(rl, 'Full Name', process.env.ADMIN_NAME || 'Rajesh Kumar');
    const email = (
      useDefaults
        ? process.env.ADMIN_EMAIL || 'admin@eaglecabs.in'
        : await ask(rl, 'Email', process.env.ADMIN_EMAIL || 'admin@eaglecabs.in')
    ).toLowerCase();
    const password = useDefaults
      ? process.env.ADMIN_PASSWORD || 'Eagle@2026'
      : await ask(rl, 'Password (min 6 chars)', process.env.ADMIN_PASSWORD || 'Eagle@2026');
    const phone = useDefaults
      ? process.env.ADMIN_PHONE || '+91 98765 43210'
      : await ask(rl, 'Phone Number', process.env.ADMIN_PHONE || '+91 98765 43210');
    const address = useDefaults
      ? process.env.ADMIN_ADDRESS || '104, Horizon Trade Centre, New Delhi'
      : await ask(
          rl,
          'Address',
          process.env.ADMIN_ADDRESS || '104, Horizon Trade Centre, New Delhi'
        );
    const photo = useDefaults
      ? process.env.ADMIN_PHOTO || ''
      : await ask(rl, 'Photo URL (optional)', process.env.ADMIN_PHOTO || '');

    if (password.length < 6) {
      console.error('Error: Password must be at least 6 characters.');
      process.exitCode = 1;
      return;
    }

    const existing = await Admin.findOne({ email });
    if (existing) {
      console.log(`\nAdmin with email "${email}" already exists.`);
      return;
    }

    const admin = await Admin.create({
      name,
      email,
      password,
      phone,
      address,
      photo,
      role: 'Super Admin',
    });

    console.log('\nAdmin registered successfully!');
    console.log({
      id: admin._id.toString(),
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      address: admin.address,
      photo: admin.photo,
      role: admin.role,
    });
  } catch (err) {
    console.error('Failed to register admin:', err.message);
    process.exitCode = 1;
  } finally {
    rl.close();
    await mongoose.connection.close();
  }
};

run();
