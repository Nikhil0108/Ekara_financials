// Example: Liability.js
module.exports = (sequelize, DataTypes) => {
  const Liability = sequelize.define('Liability', {
    name: DataTypes.STRING,
    amount: DataTypes.FLOAT,
    emi: DataTypes.FLOAT,
    interestRate: DataTypes.FLOAT,
  });
  return Liability;
};