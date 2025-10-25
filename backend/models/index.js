// backend/models/index.js
//const { sequelize } = require('../config/db');

const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const UserModel = require('./User');

// Initialize the User model properly 👇
const User = UserModel(sequelize, DataTypes);






//const User = require('./Users')(sequelize, require('sequelize').DataTypes);
const Asset = require('./Asset')(sequelize, require('sequelize').DataTypes);
const Liability = require('./Liability')(sequelize, require('sequelize').DataTypes);
const Bill = require('./Bill')(sequelize, require('sequelize').DataTypes);
const Goal = require('./Goal')(sequelize, require('sequelize').DataTypes);
const Expense = require('./Expense')(sequelize, require('sequelize').DataTypes);
const BehaviorTracking = require('./BehaviorTracking')(sequelize, require('sequelize').DataTypes);
const Product = require('./Product')(sequelize, require('sequelize').DataTypes);
const Lead = require('./Lead')(sequelize, require('sequelize').DataTypes);

// Associations
User.hasMany(Asset, { foreignKey: 'userId' });
Asset.belongsTo(User);

User.hasMany(Liability, { foreignKey: 'userId' });
Liability.belongsTo(User);

User.hasMany(Bill, { foreignKey: 'userId' });
Bill.belongsTo(User);

User.hasMany(Goal, { foreignKey: 'userId' });
Goal.belongsTo(User);

User.hasMany(Expense, { foreignKey: 'userId' });
Expense.belongsTo(User);

User.hasMany(BehaviorTracking, { foreignKey: 'userId' });
BehaviorTracking.belongsTo(User);

User.hasMany(Lead, { foreignKey: 'userId' });
Lead.belongsTo(User);

const db = {
  sequelize,
  User,
  Asset,
  Liability,
  Bill,
  Goal,
  Expense,
  BehaviorTracking,
  Product,
  Lead,
};

// Sync Models
db.sync = async () => {
  if (process.env.NODE_ENV !== 'production') {
    await sequelize.sync({ alter: true });
    console.log('📢 Database synchronized');
  }
};

module.exports = db;