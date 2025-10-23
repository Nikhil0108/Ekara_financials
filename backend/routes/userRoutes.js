// backend/routes/userRoutes.js
const express = require('express');
const router = express.Router();

// ✅ FIX: import the middleware directly (no destructuring)
const authenticate = require('../middleware/authMiddleware');

const { saveOnboarding } = require('../controllers/userController');

// Routes
router.post('/onboarding', authenticate, saveOnboarding);

module.exports = router;
