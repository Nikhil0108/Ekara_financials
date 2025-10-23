// backend/controllers/financialController/assetController.js
const { Asset } = require('../../models');

exports.getAll = async (req, res) => {
  const assets = await Asset.findAll({ where: { userId: req.userId } });
  res.json(assets);
};

exports.create = async (req, res) => {
  const { name, value, type } = req.body;
  const asset = await Asset.create({ userId: req.userId, name, value, type });
  res.status(201).json(asset);
};

// ✅ Add update
exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, value, type } = req.body;

  const asset = await Asset.findOne({ where: { id, userId: req.userId } });
  if (!asset) return res.status(404).json({ message: 'Asset not found' });

  await asset.update({ name, value, type });
  res.json(asset);
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  await Asset.destroy({ where: { id, userId: req.userId } });
  res.json({ message: 'Asset deleted' });
};
