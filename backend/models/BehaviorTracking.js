// backend/models/BehaviorTracking.js
module.exports = (sequelize, DataTypes) => {
  const BehaviorTracking = sequelize.define('BehaviorTracking', {
    date: DataTypes.DATEONLY,
    type: DataTypes.STRING,
    category: DataTypes.STRING,
    amount: DataTypes.FLOAT,
    location: DataTypes.STRING,
    pattern: DataTypes.STRING,
  });
  return BehaviorTracking;
};