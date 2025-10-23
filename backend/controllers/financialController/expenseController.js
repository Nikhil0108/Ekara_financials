// backend/controllers/financialController/expenseController.js
const { Expense, BehaviorTracking } = require('../../models');

exports.getAll = async (req, res) => {
  const expenses = await Expense.findAll({ where: { userId: req.userId } });
  res.json(expenses);
};

exports.create = async (req, res) => {
  const { name, amount, category, date, location } = req.body;
  const expense = await Expense.create({ userId: req.userId, name, amount, category, date, location });

  // Log to behavior tracking
  await BehaviorTracking.create({
    userId: req.userId,
    date,
    type: 'expense',
    category,
    amount,
    location,
  });

  res.status(201).json(expense);
};

// ✅ Add this function
exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, amount, category, date, location } = req.body;

  const expense = await Expense.findOne({ where: { id, userId: req.userId } });
  if (!expense) return res.status(404).json({ message: 'Expense not found' });

  await expense.update({ name, amount, category, date, location });
  res.json(expense);
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  await Expense.destroy({ where: { id, userId: req.userId } });
  res.json({ message: 'Expense deleted' });
};
