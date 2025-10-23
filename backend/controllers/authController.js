// backend/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { jwtSecret, jwtExpiry, refreshExpiry } = require('../config/jwtConfig');
const authService = require('../services/authService');

exports.signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await authService.createUser(email, password);
    const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: jwtExpiry });
    const refreshToken = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: refreshExpiry });

    res.status(201).json({ token, refreshToken, user: { id: user.id, email } });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await authService.validateUser(email, password);
    const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: jwtExpiry });
    const refreshToken = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: refreshExpiry });

    res.json({ token, refreshToken, user: { id: user.id, email } });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};