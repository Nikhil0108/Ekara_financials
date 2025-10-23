const express = require('express');
const router = express.Router();
const authenticate = require('../../middleware/authMiddleware');
const billController = require('../../controllers/financialController/billController');

router.get('/', authenticate, billController.getAll);
router.post('/', authenticate, billController.create);
router.put('/:id', authenticate, billController.update);
router.delete('/:id', authenticate, billController.delete);

module.exports = router;
