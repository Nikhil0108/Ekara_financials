// backend/models/Product.js
module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    name: DataTypes.STRING,
    category: DataTypes.STRING,
    subCategory: DataTypes.STRING,
    provider: DataTypes.STRING,
    minAge: DataTypes.INTEGER,
    maxAge: DataTypes.INTEGER,
    minIncome: DataTypes.FLOAT,
    eligibleCities: DataTypes.JSONB,
    discountCity: DataTypes.JSONB,
    riskProfileTarget: DataTypes.STRING,
  });
  return Product;
};