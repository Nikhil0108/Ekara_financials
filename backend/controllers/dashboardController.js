// backend/controllers/dashboardController.js
const calculateNetWorth = require('../services/financialService/netWorthService');
const calculateScore = require('../services/financialService/financialHealthScoreService');
const savingsCalculator = require('../services/financialService/savingsCalculator');

exports.getSummary = async (req, res) => {
  try {
    const userId = req.userId;
    const netWorth = await calculateNetWorth(userId);
    const financialHealthScore = await calculateScore(userId, require('../models'));
    const monthlySavings = await savingsCalculator(userId);
    const activeGoalsCount = await req.models.Goal.count({ where: { userId, status: 'active' } });

    res.json({
      netWorth,
      financialHealthScore,
      monthlySavings,
      activeGoalsCount,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getYearStats = async (req, res) => {
  // Placeholder — implement aggregation logic
  res.json({
    biggestExpenseCategory: { category: 'Travel', amount: 240000 },
    annualSavingsRate: 38.5,
    topSpendingDay: 'Saturday',
  });
};