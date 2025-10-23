// Example: Liability.js
module.exports = (sequelize, DataTypes) => {
  const Expense = sequelize.define('Expense', {
    name: DataTypes.STRING,
    amount: DataTypes.FLOAT,
    emi: DataTypes.FLOAT,
    interestRate: DataTypes.FLOAT,
  });
  return Expense;
};