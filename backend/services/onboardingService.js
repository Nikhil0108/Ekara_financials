// backend/services/onboardingService.js
const { User } = require('../models');

exports.saveOnboarding = async (userId, data) => {
  const updateData = {
    basicInfo: {
      name: data.name,
      age: Number(data.age),
      occupation: data.occupation,
      city: data.city,
      monthlyIncome: Number(data.monthlyIncome),
      phone: data.phone,
    },
    monthlyExpenses: {
      rent: Number(data.rent_emi) || 0,
      groceries: Number(data.groceries) || 0,
      utilities: Number(data.utilities) || 0,
      transport: Number(data.transport) || 0,
      entertainment: Number(data.entertainment) || 0,
      others: Number(data.others) || 0,
    },
    familyInfo: {
      maritalStatus: data.maritalStatus,
      childrenCount: Number(data.childrenCount) || 0,
      dependentsCount: Number(data.dependentsCount) || 0,
    },
    riskProfile: {
      riskTolerance: data.riskTolerance,
      investmentHorizon: data.investmentHorizon,
    },
    onboardingComplete: true,
  };

  await User.update(updateData, { where: { id: userId } });
};