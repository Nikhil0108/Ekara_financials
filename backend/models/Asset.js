// backend/models/Asset.js
module.exports = (sequelize, DataTypes) => {
  const Asset = sequelize.define('Asset', {
    name: DataTypes.STRING,
    value: DataTypes.FLOAT,
    type: DataTypes.STRING,
  });
  return Asset;
};