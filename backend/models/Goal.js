// Example: Liability.js
module.exports = (sequelize, DataTypes) => {
  const Goal = sequelize.define('Goal', {
    name: DataTypes.STRING,
    amount: DataTypes.FLOAT,
    emi: DataTypes.FLOAT,
    interestRate: DataTypes.FLOAT,
  });
  return Goal;
};