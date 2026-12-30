const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { config } = require('../config/db');
const { fileToBase64 } = require('../middleware/uploadMiddleware');

const signToken = (id) =>
  jwt.sign({ id }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });

const sanitizeAdmin = (admin) => ({
  id: admin._id,
  name: admin.name,
  email: admin.email,
  phone: admin.phone,
  address: admin.address,
  photo: admin.photo,
  role: admin.role,
  createdAt: admin.createdAt,
  updatedAt: admin.updatedAt,
});

// POST /api/auth/login
const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      throw new Error('Email and password are required');
    }

    const admin = await Admin.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!admin || !(await admin.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    const token = signToken(admin._id);
    res.json({
      success: true,
      message: 'Logged in successfully',
      data: {
        token,
        user: sanitizeAdmin(admin),
      },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/logout
const logoutAdmin = (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully',
    data: null,
  });
};

// GET /api/auth/profile
const getProfile = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin._id);
    if (!admin) {
      res.status(404);
      throw new Error('Admin profile not found');
    }
    res.json({
      success: true,
      data: sanitizeAdmin(admin),
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/auth/profile
const updateProfile = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin._id);
    if (!admin) {
      res.status(404);
      throw new Error('Admin profile not found');
    }

    const { name, email, phone, address, photo } = req.body;

    if (email && email.toLowerCase().trim() !== admin.email) {
      const existing = await Admin.findOne({ email: email.toLowerCase().trim() });
      if (existing) {
        res.status(409);
        throw new Error('Email already in use by another admin');
      }
      admin.email = email.toLowerCase().trim();
    }

    if (name !== undefined) admin.name = name;
    if (phone !== undefined) admin.phone = phone;
    if (address !== undefined) admin.address = address;

    if (req.file) {
      admin.photo = fileToBase64(req.file);
    } else if (photo !== undefined) {
      admin.photo = photo;
    }

    await admin.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: sanitizeAdmin(admin),
    });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/auth/profile/photo
const changeProfilePhoto = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin._id);
    if (!admin) {
      res.status(404);
      throw new Error('Admin profile not found');
    }

    if (req.file) {
      admin.photo = fileToBase64(req.file);
    } else if (req.body.photo) {
      admin.photo = req.body.photo;
    } else {
      res.status(400);
      throw new Error('Please upload a photo file or provide a Base64/URL string');
    }

    await admin.save();

    res.json({
      success: true,
      message: 'Profile photo updated successfully',
      data: sanitizeAdmin(admin),
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/change-password
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      res.status(400);
      throw new Error('Current password and a new password (min 6 chars) are required');
    }

    const admin = await Admin.findById(req.admin._id).select('+password');
    if (!admin || !(await admin.matchPassword(currentPassword))) {
      res.status(401);
      throw new Error('Current password is incorrect');
    }

    admin.password = newPassword;
    await admin.save();

    res.json({
      success: true,
      message: 'Password changed successfully',
      data: null,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  loginAdmin,
  logoutAdmin,
  getProfile,
  updateProfile,
  changeProfilePhoto,
  changePassword,
};
