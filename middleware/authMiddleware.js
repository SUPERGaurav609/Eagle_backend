const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { config } = require('../config/db');

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401);
      throw new Error('Not authorized, token missing');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, config.jwtSecret);

    const admin = await Admin.findById(decoded.id);
    if (!admin) {
      res.status(401);
      throw new Error('Not authorized, admin not found');
    }

    req.admin = admin;
    next();
  } catch (err) {
    res.status(401);
    next(new Error(err.message || 'Not authorized, invalid token'));
  }
};

module.exports = { protect };
