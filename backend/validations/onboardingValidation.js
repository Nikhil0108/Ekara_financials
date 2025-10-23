// backend/validations/onboardingValidation.js
const { body } = require('express-validator');

module.exports = [
  body('name').notEmpty(),
  body('age').isInt({ min: 18, max: 100 }),
  body('monthlyIncome').isFloat({ min: 1000 }),
  body('phone').matches(/^[6-9]\d{9}$/), // Indian phone
];