// backend/validations/financialValidation.js
const { body } = require('express-validator');

module.exports = [
  body('name').notEmpty(),
  body('value').optional().isFloat({ min: 0 }),
  body('amount').optional().isFloat({ min: 0 }),
  body('emi').optional().isFloat({ min: 0 }),
];