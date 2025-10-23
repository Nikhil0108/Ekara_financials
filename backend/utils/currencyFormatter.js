// backend/utils/currencyFormatter.js
module.exports = (num) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
}).format(num);