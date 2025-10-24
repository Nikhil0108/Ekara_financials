// // backend/routes/productRoutes.js
// const express = require('express');
// const router = express.Router();

// // ✅ Import middleware directly (no destructuring)
// const authenticate = require('../middleware/authMiddleware');

// // Controller import
// const productController = require('../controllers/productController');

// // Routes
// router.get('/', authenticate, productController.getAll);
// router.post('/lead', authenticate, productController.captureLead);

// module.exports = router;
const express = require('express');
const router = express.Router();

// Middleware
const authenticate = require('../middleware/authMiddleware');

// Controller
const productController = require('../controllers/productController');

/**
 * 🛍️ Routes
 *
 * - GET /api/products          → Public route (fetch all products)
 * - POST /api/products/lead    → Protected route (capture user interest)
 */

// ✅ Make the products listing PUBLIC
router.get('/', productController.getAll);

// 🔒 Keep lead capture protected
router.post('/lead', authenticate, productController.captureLead);

module.exports = router;

// // backend/routes/productRoutes.js
// const express = require('express');
// const router = express.Router();

// // Middleware
// const authenticate = require('../middleware/authMiddleware');

// // Controller
// const productController = require('../controllers/productController');

// /**
//  * 🛍️ Routes
//  *
//  * - GET /api/products          → Protected route (only logged‑in users)
//  * - POST /api/products/lead    → Protected route (submit interest)
//  */

// router.get('/', authenticate, productController.getAll);
// router.post('/lead', authenticate, productController.captureLead);

// module.exports = router;