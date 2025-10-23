// backend/utils/calculateDTI.js
module.exports = (emis, income) => {
  const totalEMI = emis.reduce((sum, l) => sum + l.emi, 0);
  return income ? totalEMI / income : 0;
};