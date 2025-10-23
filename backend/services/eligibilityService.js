// backend/services/eligibilityService.js
module.exports = {
  isEligible: (user, product) => {
    const age = user.basicInfo?.age || 0;
    const income = user.basicInfo?.monthlyIncome || 0;
    const city = user.basicInfo?.city || '';

    if (age < product.minAge || age > product.maxAge) return false;
    if (income < product.minIncome) return false;
    if (product.eligibleCities && !product.eligibleCities.includes(city)) return false;
    return true;
  },
};