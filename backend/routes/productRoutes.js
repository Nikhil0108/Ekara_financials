// backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();

// ✅ Import middleware directly (no destructuring)
const authenticate = require('../middleware/authMiddleware');

// Controller import
const productController = require('../controllers/productController');

// Routes
router.get('/', authenticate, productController.getAll);
router.post('/lead', authenticate, productController.captureLead);

module.exports = router;
