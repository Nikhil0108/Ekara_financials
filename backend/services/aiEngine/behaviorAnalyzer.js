// backend/services/aiEngine/behaviorAnalyzer.js
// Placeholder for future ML-ready analysis
module.exports = {
  logAction: async (userId, type, category, amount, location) => {
    await require('../../models').BehaviorTracking.create({
      userId,
      date: new Date(),
      type,
      category,
      amount,
      location,
    });
  },
};