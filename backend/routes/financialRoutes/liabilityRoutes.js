// backend/routes/financialRoutes/liabilityRoutes.js
const express = require('express');
const router = express.Router();

// ✅ Import middleware directly, not destructured
const authenticate = require('../../middleware/authMiddleware');

// Controller import
const liabilityController = require('../../controllers/financialController/liabilityController');

// Routes
router.get('/', authenticate, liabilityController.getAll);
router.post('/', authenticate, liabilityController.create);
router.delete('/:id', authenticate, liabilityController.delete);

module.exports = router;
