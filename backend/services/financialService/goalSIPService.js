// backend/services/financialService/goalSIPService.js
module.exports = (target, current, deadline) => {
  const diff = new Date(deadline) - new Date();
  const months = Math.ceil(diff / (1000 * 60 * 60 * 24 * 30));

  if (months <= 0) return 0;
  return Math.ceil((target - current) / months);
};