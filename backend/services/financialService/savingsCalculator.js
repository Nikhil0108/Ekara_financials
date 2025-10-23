// backend/services/financialService/savingsCalculator.js
const { Liability } = require('../../models');

module.exports = async (userId) => {
  const user = await require('../../models').User.findByPk(userId);
  const emis = await Liability.findAll({ where: { userId } });
  const totalEMI = emis.reduce((sum, l) => sum + l.emi, 0);
  const expensesTotal = Object.values(user.monthlyExpenses || {}).reduce((a, b) => a + b, 0);

  return user.basicInfo.monthlyIncome - totalEMI - expensesTotal;
};