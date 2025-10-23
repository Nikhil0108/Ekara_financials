// backend/services/financialService/financialHealthScoreService.js
const calculateDTIScore = (dti) => (dti < 0.2 ? 10 : dti < 0.4 ? 7 : dti < 0.6 ? 5 : 3);
const calculateEmergencyScore = (months) => (months >= 6 ? 10 : months >= 3 ? 6 : 3);
const calculateSavingsScore = (rate) => (rate > 0.3 ? 10 : rate > 0.2 ? 8 : rate > 0.1 ? 6 : 4);

const getLiquidAssetTypes = () => ['Savings', 'Fixed Deposit', 'Cash', 'Liquid Fund'];

module.exports = async (userId, models) => {
  const { User, Asset, Liability, Expense } = models;
  const user = await User.findByPk(userId);

  if (!user?.basicInfo?.monthlyIncome) return 0;

  const income = user.basicInfo.monthlyIncome;
  const emis = await Liability.findAll({ where: { userId } });
  const totalEMI = emis.reduce((sum, l) => sum + l.emi, 0);
  const dti = income ? totalEMI / income : 0;
  const dtiScore = calculateDTIScore(dti) * 0.3;

  const expensesTotal = Object.values(user.monthlyExpenses || {}).reduce((a, b) => a + b, 0);
  const emergencyNeeded = expensesTotal * 6;
  const liquidAssets = await Asset.findAll({
    where: { userId, type: getLiquidAssetTypes() },
  });
  const emergencyFund = liquidAssets.reduce((sum, a) => sum + a.value, 0);
  const emergencyMonths = expensesTotal ? emergencyFund / expensesTotal : 0;
  const emergencyScore = calculateEmergencyScore(emergencyMonths) * 0.25;

  const monthlySavings = income - totalEMI - expensesTotal;
  const savingsRate = income ? monthlySavings / income : 0;
  const savingsScore = calculateSavingsScore(savingsRate) * 0.25;

  const assets = await Asset.findAll({ where: { userId } });
  const uniqueTypes = new Set(assets.map(a => a.type)).size;
  const diversificationScore = (uniqueTypes >= 4 ? 10 : uniqueTypes >= 2 ? 7 : 4) * 0.2;

  const total = dtiScore + emergencyScore + savingsScore + diversificationScore;
  return Number(total.toFixed(1));
};