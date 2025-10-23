// scripts/seed-db.js
require('dotenv').config();
const { sequelize } = require('../backend/models');
const seedRoles = require('../backend/seeds/roles.seed');
const seedProducts = require('../backend/seeds/products.seed');

async function seed() {
  try {
    await sequelize.authenticate();
    await seedRoles();
    await seedProducts();
    console.log('🎉 All seed data loaded!');
  } catch (err) {
    console.error(err);
  } finally {
    await sequelize.close();
  }
}

seed();