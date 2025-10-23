// backend/services/authService.js
const bcrypt = require('bcrypt');
const { User } = require('../models');

exports.createUser = async (email, password) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw new Error('Email already in use');

  const hashed = await bcrypt.hash(password, 10);
  return await User.create({ email, password: hashed });
};

exports.validateUser = async (email, password) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error('Invalid credentials');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Invalid credentials');

  return user;
};