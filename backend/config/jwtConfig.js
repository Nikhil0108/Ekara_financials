// backend/config/jwtConfig.js
module.exports = {
  jwtSecret: process.env.JWT_SECRET || '530d9c8311691dc79a3779e2c803f1d9d31bf0f032488b7164c68e8717ffa6a0b74797789f63eb21fb1f0527fa8a85362f95285797399e954db2682ac06a78bd',
  jwtExpiry: '15m',
  refreshExpiry: '7d',
};