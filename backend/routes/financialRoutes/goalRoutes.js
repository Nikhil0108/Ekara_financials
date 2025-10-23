// backend/routes/financialRoutes/goalsRoutes.js
const express = require('express');
const router = express.Router();

// ✅ Import middleware directly
const authenticate = require('../../middleware/authMiddleware');

// Controller import (update the path and function names to match your actual controller)
const goalsController = require('../../controllers/financialController/goalsController');

// Routes
router.get('/', authenticate, goalsController.getAll);
router.post('/', authenticate, goalsController.create);
router.put('/:id', authenticate, goalsController.update);
router.delete('/:id', authenticate, goalsController.delete);

module.exports = router;
