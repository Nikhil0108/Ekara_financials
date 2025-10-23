// backend/models/Lead.js
module.exports = (sequelize, DataTypes) => {
  const Lead = sequelize.define('Lead', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    city: DataTypes.STRING,
    productName: DataTypes.STRING,
    locationDiscountApplied: DataTypes.BOOLEAN,
  });
  return Lead;
};