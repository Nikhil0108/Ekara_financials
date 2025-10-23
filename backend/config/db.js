// backend/config/db.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'ekara_db',
  process.env.DB_USER || 'ekara',
  process.env.DB_PASS || 'securepass',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false,
    port: process.env.DB_PORT || 5432,
  }
);

module.exports = { sequelize };