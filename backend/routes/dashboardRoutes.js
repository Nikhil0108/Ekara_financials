// backend/routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();

// ✅ FIX: import middleware directly (no destructuring)
const authenticate = require('../middleware/authMiddleware');

// ✅ import controller functions (these can stay destructured)
const { getSummary, getYearStats } = require('../controllers/dashboardController');

// Routes
router.get('/summary', authenticate, getSummary);
router.get('/year-stats', authenticate, getYearStats);

module.exports = router;
