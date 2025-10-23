// backend/controllers/financialController/billController.js
const { Bill } = require('../../models');

exports.getAll = async (req, res) => {
  const bills = await Bill.findAll({ where: { userId: req.userId } });
  res.json(bills);
};

exports.create = async (req, res) => {
  const { name, amount, dueDate, status = 'pending' } = req.body;
  const bill = await Bill.create({ userId: req.userId, name, amount, dueDate, status });
  res.status(201).json(bill);
};

// ✅ Add this function
exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, amount, dueDate, status } = req.body;

  const bill = await Bill.findOne({ where: { id, userId: req.userId } });
  if (!bill) return res.status(404).json({ message: 'Bill not found' });

  await bill.update({ name, amount, dueDate, status });
  res.json(bill);
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  await Bill.destroy({ where: { id, userId: req.userId } });
  res.json({ message: 'Bill deleted' });
};
