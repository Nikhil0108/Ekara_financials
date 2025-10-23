// backend/services/financialService/netWorthService.js
const { Asset, Liability } = require('../../models');

const calculateNetWorth = async (userId) => {
  const assets = await Asset.findAll({ where: { userId } });
  const liabilities = await Liability.findAll({ where: { userId } });

  const totalAssets = assets.reduce((sum, a) => sum + a.value, 0);
  const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0);

  return totalAssets - totalLiabilities;
};

module.exports = calculateNetWorth;