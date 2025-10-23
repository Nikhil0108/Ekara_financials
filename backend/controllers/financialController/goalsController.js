// backend/controllers/financialController/goalController.js
const { Goal } = require('../../models');
const goalSIPService = require('../../services/financialService/goalSIPService');

exports.getAll = async (req, res) => {
  const goals = await Goal.findAll({ where: { userId: req.userId } });
  const goalsWithSIP = goals.map(g => ({
    ...g.toJSON(),
    requiredMonthlyContribution: goalSIPService(g.targetAmount, g.currentAmount, g.deadline),
  }));
  res.json(goalsWithSIP);
};

exports.create = async (req, res) => {
  const { name, targetAmount, deadline, currentAmount, category } = req.body;
  const goal = await Goal.create({
    userId: req.userId,
    name,
    targetAmount,
    deadline,
    currentAmount,
    category,
    status: 'active',
  });
  res.status(201).json(goal);
};

// ✅ Add this function
exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, targetAmount, deadline, currentAmount, category, status } = req.body;

  const goal = await Goal.findOne({ where: { id, userId: req.userId } });
  if (!goal) return res.status(404).json({ message: 'Goal not found' });

  await goal.update({ name, targetAmount, deadline, currentAmount, category, status });
  res.json(goal);
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  await Goal.destroy({ where: { id, userId: req.userId } });
  res.json({ message: 'Goal deleted' });
};
