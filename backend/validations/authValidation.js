// backend/validations/authValidation.js
const { body } = require('express-validator');

module.exports = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
];