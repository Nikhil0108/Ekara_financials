// // backend/services/authService.js
// const bcrypt = require('bcrypt');
// const { User} = require('../models');

// // exports.createUser = async (email, password) => {
// //   const existing = await Users.findOne({ where: { email } });
// //   if (existing) throw new Error('Email already in use');

// //   const hashed = await bcrypt.hash(password, 10);
// //   return await Users.create({ email, password: hashed });
// // };

// exports.createUser = async (email, password) => {
//   try {
//     console.log('[createUser] Called with:', { email });

//     // Check if user already exists
//     const existing = await User.findOne({ where: { email } });
//     if (existing) {
//       console.log('[createUser] User already exists:', existing.dataValues);
//       throw new Error('Email already in use');
//     }

//     // Hash password
//     console.log('[createUser] Hashing password...');
//     const hashed = await bcrypt.hash(password, 10);

//     // Create new user
//     const newUser = await User.create({ email, password: hashed });
//     console.log('[createUser] New user created successfully:', newUser.dataValues);

//     // Check persistence
//     console.log('[createUser] Verifying persistence...');
//     const verify = await User.findByPk(newUser.id);
//     console.log('[createUser] Found from DB:', verify ? verify.dataValues : 'Not found');

//     return newUser;
//   } catch (error) {
//     console.error('[createUser] Error:', error);
//     throw error;
//   }
// };

// exports.validateUser = async (email, password) => {
//   const user = await User.findOne({ where: { email } });
//   if (!user) throw new Error('Invalid credentials');

//   const valid = await bcrypt.compare(password, user.password);
//   if (!valid) throw new Error('Invalid credentials');

//   return user;
// };

// backend/services/authService.js
const bcrypt = require('bcrypt');
const { User } = require('../models');

const SALT_ROUNDS = 10;

// ─────────────────────────────
// Create new user
// ─────────────────────────────
exports.createUser = async (email, password, name) => {
  console.log('[createUser] Called with:', { email });

  // check existing
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) throw new Error('User already exists');

  // hash password before saving
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await User.create({
    email,
    password: hashedPassword,
    name,
  });

  console.log('[createUser] Created user:', user.id);
  return user;
};

// ─────────────────────────────
// Validate login credentials
// ─────────────────────────────
// exports.validateUser = async (email, password) => {
//   const user = await User.findOne({ where: { email } });
//   if (!user) throw new Error('Invalid credentials (no user found)');

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) throw new Error('Invalid credentials (bad password)');

//   return user;
// };

exports.validateUser = async (email, password) => {
  // normalize input
console.log('[validateUser] email:', email);
console.log('[validateUser] found user:', user?.dataValues);
console.log('[validateUser] bcrypt.compare ->', await bcrypt.compare(password, user.password));

  const normalizedEmail = email.trim().toLowerCase();
  console.log('[validateUser] email used for query:', normalizedEmail);

  const user = await User.findOne({ where: { email: normalizedEmail } });
  console.log('[validateUser] found user:', user?.dataValues);

  if (!user) throw new Error('Invalid credentials');

  const valid = await bcrypt.compare(password, user.password);
  console.log('[validateUser] Password valid?', valid);

  if (!valid) throw new Error('Invalid credentials');
  return user;
};