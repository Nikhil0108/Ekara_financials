// // backend/controllers/authController.js
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const { User } = require('../models');
// const { jwtSecret, jwtExpiry, refreshExpiry } = require('../config/jwtConfig');
// const authService = require('../services/authService');

// exports.signup = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await authService.createUser(email, password);
//     const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: jwtExpiry });
//     const refreshToken = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: refreshExpiry });

//     res.status(201).json({ token, refreshToken, user: { id: user.id, email } });
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await authService.validateUser(email, password);
//     const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: jwtExpiry });
//     const refreshToken = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: refreshExpiry });

//     res.json({ token, refreshToken, user: { id: user.id, email } });
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

// backend/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { jwtSecret, jwtExpiry, refreshExpiry } = require('../config/jwtConfig');
const authService = require('../services/authService');

// Helper function to set HTTP-only cookies
const setAuthCookies = (res, token, refreshToken) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

exports.signup = async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const user = await authService.createUser(email, password, name);

    const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: jwtExpiry });
    const refreshToken = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: refreshExpiry });

    // Save tokens in HTTP-only cookies
    setAuthCookies(res, token, refreshToken);

    // Optional: store refresh token in DB
    await user.update({ refreshToken });

    res.status(201).json({ user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    console.error('Signup failed:', err);
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await authService.validateUser(email, password);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: jwtExpiry });
    const refreshToken = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: refreshExpiry });

    setAuthCookies(res, token, refreshToken);
    await user.update({ refreshToken });

    res.json({ user: { id: user.id, email: user.email } });
  } catch (err) {
    console.error('Login failed:', err);
    res.status(400).json({ message: err.message });
  }
};

exports.logout = async (req, res) => {
  try {
    res.clearCookie('token');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Logout failed' });
  }
};