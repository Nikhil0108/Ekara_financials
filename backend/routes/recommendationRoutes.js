// backend/routes/recommendationRoutes.js
const express = require('express');
const router = express.Router();

// ✅ FIX: import middleware directly, not destructured
const authenticate = require('../middleware/authMiddleware');

// ✅ Controller import stays destructured (it’s exported correctly)
const { getRecommendations } = require('../controllers/recommendationsController');

// Routes
router.get('/', authenticate, getRecommendations);

module.exports = router;
