// Example: Liability.js
module.exports = (sequelize, DataTypes) => {
  const Bill = sequelize.define('Bill', {
    name: DataTypes.STRING,
    amount: DataTypes.FLOAT,
    emi: DataTypes.FLOAT,
    interestRate: DataTypes.FLOAT,
  });
  return Bill;
};