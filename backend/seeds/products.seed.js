// backend/seeds/products.seed.js
/**
 * Seeding script for financial product marketplace
 * Targets Indian users with realistic banks, eligibility, and offers
 */

const { Product, sequelize } = require('../models');

const productData = [
  // --- LOANS ---
  {
    name: 'Saffron Home Loan',
    category: 'Loan',
    subCategory: 'Home Loan',
    provider: 'ICICI Bank',
    minAge: 21,
    maxAge: 65,
    minIncome: 40000,
    eligibleCities: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune'],
    discountCity: { Bangalore: 0.2, Pune: 0.15 }, // 20%, 15%
    riskProfileTarget: null,
    description: 'Low-interest home loan with flexible tenure up to 30 years.',
  },
  {
    name: 'Swift Personal Loan',
    category: 'Loan',
    subCategory: 'Personal Loan',
    provider: 'HDFC Bank',
    minAge: 23,
    maxAge: 60,
    minIncome: 30000,
    eligibleCities: ['All'],
    discountCity: { Bangalore: 0.1, 'Mumbai': 0.1 },
    riskProfileTarget: null,
    description: 'Instant approval up to ₹25 lakh. Disbursal in 24 hours.',
  },
  {
    name: 'Green Vehicle Finance',
    category: 'Loan',
    subCategory: 'Car Loan',
    provider: 'Axis Bank',
    minAge: 21,
    maxAge: 65,
    minIncome: 35000,
    eligibleCities: ['Mumbai', 'Delhi', 'Bangalore'],
    discountCity: { 'Mumbai': 0.12 },
    riskProfileTarget: null,
    description: 'Special rates for electric vehicle buyers.',
  },

  // --- INSURANCE ---
  {
    name: 'ProtectPlus Term Plan',
    category: 'Insurance',
    subCategory: 'Term Insurance',
    provider: 'LIC',
    minAge: 18,
    maxAge: 65,
    minIncome: 20000,
    eligibleCities: ['All'],
    discountCity: null,
    riskProfileTarget: 'low',
    description: 'High coverage at affordable premiums. Tax benefits under 80C.',
  },
  {
    name: 'Health Shield Max',
    category: 'Insurance',
    subCategory: 'Health Insurance',
    provider: 'Star Health',
    minAge: 5,
    maxAge: 75,
    minIncome: 20000,
    eligibleCities: ['Delhi', 'Hyderabad', 'Chennai', 'Kolkata'],
    discountCity: { 'Hyderabad': 0.15 },
    riskProfileTarget: null,
    description: 'Comprehensive family health cover with no room rent capping.',
  },
  {
    name: 'DriveSecure Car Insurance',
    category: 'Insurance',
    subCategory: 'Car Insurance',
    provider: 'Bajaj Allianz',
    minAge: 18,
    maxAge: 70,
    minIncome: 25000,
    eligibleCities: ['All'],
    discountCity: null,
    riskProfileTarget: null,
    description: 'Zero depreciation cover + roadside assistance.',
  },

  // --- INVESTMENTS ---
  {
    name: 'Flexi SIP - Large Cap Fund',
    category: 'Investment',
    subCategory: 'Mutual Fund',
    provider: 'Kotak MF',
    minAge: 18,
    maxAge: 70,
    minIncome: 30000,
    eligibleCities: ['All'],
    discountCity: null,
    riskProfileTarget: 'high',
    description: 'Consistent performer in large-cap equity segment.',
  },
  {
    name: 'SafeGrow Fixed Deposit',
    category: 'Investment',
    subCategory: 'Fixed Deposit',
    provider: 'SBI',
    minAge: 10,
    maxAge: 100,
    minIncome: 10000,
    eligibleCities: ['All'],
    discountCity: null,
    riskProfileTarget: 'low',
    description: 'Senior citizens get 0.5% extra interest. Tenure: 1–10 years.',
  },
  {
    name: 'Gold Savings Plan',
    category: 'Investment',
    subCategory: 'Gold',
    provider: 'MMTC-PAMP',
    minAge: 18,
    maxAge: 75,
    minIncome: 15000,
    eligibleCities: ['Mumbai', 'Delhi', 'Bangalore'],
    discountCity: { 'Bangalore': 0.05 },
    riskProfileTarget: 'medium',
    description: 'Buy 24K gold digitally with free insured delivery.',
  },
  {
    name: 'Nifty 50 Index Fund',
    category: 'Investment',
    subCategory: 'Index Fund',
    provider: 'UTI',
    minAge: 18,
    maxAge: 70,
    minIncome: 25000,
    eligibleCities: ['All'],
    discountCity: null,
    riskProfileTarget: 'medium',
    description: 'Low-cost passive fund tracking Nifty 50.',
  },
  {
    name: 'PPF Express Account',
    category: 'Investment',
    subCategory: 'PPF',
    provider: 'Post Office',
    minAge: 18,
    maxAge: 60,
    minIncome: 10000,
    eligibleCities: ['All'],
    discountCity: null,
    riskProfileTarget: 'low',
    description: 'Tax-free returns up to 7.1%. Eligible for 80C deduction.',
  },
];

/**
 * Seeds the Product table
 * Clears existing data in development
 */
async function seedProducts() {
  try {
    console.log('🌱 Seeding financial products...');

    // Optionally clear existing products (only in dev)
    if (process.env.NODE_ENV !== 'production') {
      await Product.destroy({ where: {}, truncate: true });
      console.log('🗑️  Existing products cleared');
    }

    const created = await Product.bulkCreate(productData, {
      updateOnDuplicate: ['name'] // Update if exists
    });

    console.log(`✅ ${created.length} products seeded successfully!`);
    return created;
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    throw err;
  }
}

// Run immediately if this file is executed directly
if (require.main === module) {
  seedProducts()
    .then(() => sequelize.close())
    .catch(err => {
      console.error('Seeding script failed:', err);
      process.exit(1);
    });
}

module.exports = seedProducts;