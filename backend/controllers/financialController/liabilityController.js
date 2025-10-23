// backend/controllers/financialController/liabilityController.js
const { Liability } = require('../../models');

exports.getAll = async (req, res) => {
  const liabilities = await Liability.findAll({ where: { userId: req.userId } });
  res.json(liabilities);
};

exports.create = async (req, res) => {
  const { name, amount, emi, interestRate } = req.body;
  const liability = await Liability.create({ userId: req.userId, name, amount, emi, interestRate });
  res.status(201).json(liability);
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  await Liability.destroy({ where: { id, userId: req.userId } });
  res.json({ message: 'Liability deleted' });
};