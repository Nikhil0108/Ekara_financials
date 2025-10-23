const express = require('express');
const router = express.Router();
const authenticate = require('../../middleware/authMiddleware');
const expenseController = require('../../controllers/financialController/expenseController'); // ✅ correct

router.get('/', authenticate, expenseController.getAll);
router.post('/', authenticate, expenseController.create);
router.put('/:id', authenticate, expenseController.update);
router.delete('/:id', authenticate, expenseController.delete);

module.exports = router;
