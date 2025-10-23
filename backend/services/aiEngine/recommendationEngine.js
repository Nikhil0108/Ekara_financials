// backend/services/aiEngine/recommendationEngine.js
const dangerPointDetector = require('./dangerPointDetector');
const { Product, User, Goal } = require('../../models');

module.exports = async (userId) => {
  const [dangers, user, goals, products] = await Promise.all([
    dangerPointDetector(userId),
    User.findByPk(userId),
    Goal.findAll({ where: { userId, status: 'active' } }),
    Product.findAll(),
  ]);

  const recs = [];

  // Behavioral insight
  if (dangers.some(d => d.type === 'high_weekend_spend')) {
    recs.push({
      type: 'behavioral',
      title: 'Control Weekend Spending',
      desc: 'You’re spending significantly more on weekends. Consider setting a weekly limit.',
    });
  }

  // Goal acceleration
  goals.forEach(goal => {
    const monthsLeft = (new Date(goal.deadline) - new Date()) / (30 * 24 * 60 * 60 * 1000);
    if (monthsLeft > 0) {
      const needed = (goal.targetAmount - goal.currentAmount) / monthsLeft;
      if (needed > 1000) {
        recs.push({
          type: 'goal',
          title: `Boost ${goal.name} Goal`,
          desc: `Increase monthly SIP to ₹${Math.ceil(needed)} to reach target on time.`,
        });
      }
    }
  });

  // Product recommendations
  const eligible = products.filter(p => {
    if (user.basicInfo.age < p.minAge || user.basicInfo.age > p.maxAge) return false;
    if (user.basicInfo.monthlyIncome < p.minIncome) return false;
    if (p.eligibleCities && !p.eligibleCities.includes(user.basicInfo.city)) return false;
    if (p.riskProfileTarget && p.riskProfileTarget !== user.riskProfile?.riskTolerance) return false;
    return true;
  });

  eligible.slice(0, 2).forEach(p => {
    recs.push({
      type: 'product',
      title: `Recommended: ${p.name}`,
      desc: p.description || `${p.provider} offer for ${user.basicInfo.city} residents.`,
      provider: p.provider,
    });
  });

  return recs;
};