// backend/routes/financialRoutes/assetRoutes.js
const express = require('express');
const router = express.Router();

// ✅ Import middleware directly
const authenticate = require('../../middleware/authMiddleware');

// Controller import (keep as is)
const assetController = require('../../controllers/financialController/assetController');

// Routes
router.get('/', authenticate, assetController.getAll);
router.post('/', authenticate, assetController.create);
router.delete('/:id', authenticate, assetController.delete);

module.exports = router;
