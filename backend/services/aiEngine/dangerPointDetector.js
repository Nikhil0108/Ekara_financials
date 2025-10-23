// backend/services/aiEngine/dangerPointDetector.js
const { Expense, Bill, Asset, Liability } = require('../../models');
const { Op } = require('sequelize');

module.exports = async (userId) => {
  const dangers = [];

  // 1. Emergency Fund < 3 months
  const user = await require('../../models').User.findByPk(userId);
  const expensesTotal = Object.values(user.monthlyExpenses || {}).reduce((a, b) => a + b, 0);
  const liquidAssets = await Asset.findAll({
    where: {
      userId,
      type: ['Savings', 'Fixed Deposit', 'Cash', 'Liquid Fund'],
    },
  });
  const emergencyFund = liquidAssets.reduce((sum, a) => sum + a.value, 0);
  if (expensesTotal > 0 && emergencyFund < expensesTotal * 3) {
    dangers.push({
      type: 'emergency_fund_low',
      message: `Emergency fund covers only ${Math.round(emergencyFund / expensesTotal)} month(s). Target: 6 months.`,
      severity: 'critical',
    });
  }

  // 2. High Weekend Spend
  const expenses = await Expense.findAll({
    where: { userId, date: { [Op.gte]: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) } },
    attributes: ['amount', 'date'],
  });

  const byDay = [0, 0, 0, 0, 0, 0, 0];
  expenses.forEach(exp => {
    const day = new Date(exp.date).getDay();
    byDay[day] += exp.amount;
  });

  const weekdays = byDay.slice(1, 6).reduce((a, b) => a + b, 0) / 5;
  const weekends = (byDay[0] + byDay[6]) / 2;

  if (weekdays > 0 && weekends > weekdays * 1.4) {
    dangers.push({
      type: 'high_weekend_spend',
      message: `Weekend spending is ${(weekends / weekdays * 100).toFixed(0)}% higher than weekdays.`,
      severity: 'warning',
    });
  }

  // 3. Upcoming Bills
  const upcomingBills = await Bill.findAll({
    where: {
      userId,
      dueDate: {
        [Op.and]: [
          { [Op.gte]: new Date() },
          { [Op.lte]: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
        ],
      },
      status: 'pending',
    },
  });

  upcomingBills.forEach(bill => {
    dangers.push({
      type: 'bill_imminent',
      message: `${bill.name} of ₹${bill.amount} is due on ${bill.dueDate.toISOString().split('T')[0]}`,
      severity: 'critical',
    });
  });

  return dangers;
};