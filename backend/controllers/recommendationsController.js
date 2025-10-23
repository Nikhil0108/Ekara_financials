// backend/controllers/recommendationsController.js
const dangerPointDetector = require('../services/aiEngine/dangerPointDetector');
const recommendationEngine = require('../services/aiEngine/recommendationEngine');

exports.getRecommendations = async (req, res) => {
  try {
    const userId = req.userId;
    const dangerPoints = await dangerPointDetector(userId);
    const recommendations = await recommendationEngine(userId);

    res.json({ dangerPoints, recommendations });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};