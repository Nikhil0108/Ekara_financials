// backend/controllers/userController.js
const { User } = require('../models');
const onboardingService = require('../services/onboardingService');

exports.saveOnboarding = async (req, res) => {
  try {
    const userId = req.userId;
    const data = req.body;

    await onboardingService.saveOnboarding(userId, data);

    res.json({ message: 'Onboarding saved successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};