// // backend/server.js
// const express = require('express');
// const cors = require('cors');
// const cookieParser = require('cookie-parser');
// const rateLimiter = require('./middleware/rateLimiter');
// const errorHandler = require('./middleware/errorHandler');
// const db = require('./models');

// // Routes
// const authRoutes = require('./routes/authRoutes');
// const userRoutes = require('./routes/userRoutes');
// const dashboardRoutes = require('./routes/dashboardRoutes');
// const recommendationRoutes = require('./routes/recommendationRoutes');
// const productRoutes = require('./routes/productRoutes');
// const assetRoutes = require('./routes/financialRoutes/assetRoutes');
// const liabilityRoutes = require('./routes/financialRoutes/liabilityController'); // Fix if needed
// // Add other CRUD routes similarly

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
// app.use(cookieParser());
// app.use(express.json());
// app.use(rateLimiter);

// // Attach models to req for controllers
// app.use(async (req, res, next) => {
//   req.models = db;
//   next();
// });

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/users', userRoutes);
// app.use('/api/dashboard', dashboardRoutes);
// app.use('/api/recommendations', recommendationRoutes);
// app.use('/api/products', productRoutes);
// app.use('/api/user/assets', assetRoutes);
// app.use('/api/user/liabilities', require('./routes/financialRoutes/liabilityRoutes'));
// app.use('/api/goals', require('./routes/financialRoutes/goalRoutes'));
// app.use('/api/bills', require('./routes/financialRoutes/billRoutes'));
// app.use('/api/expenses', require('./routes/financialRoutes/expenseRoutes'));

// // Health Check
// app.get('/api/health', (req, res) => {
//   res.json({ status: 'OK', timestamp: new Date().toISOString() });
// });

// // Error Handler
// app.use(errorHandler);

// // Start Server
// const start = async () => {
//   try {
//     await db.sequelize.authenticate();
//     console.log('🟢 Database connected');

//     // Sync models
//     await db.sync();

//     // Seed data (once)
//     if (process.env.NODE_ENV !== 'production') {
//       const { default: seedProducts } = require('./seeds/products.seed');
//       await seedProducts();
//     }

//     // Start cron jobs
//     require('./jobs/setupCron');

//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on http://localhost:${PORT}`);
//       console.log(`🔧 API: http://localhost:${PORT}/api/health`);
//     });
//   } catch (err) {
//     console.error('❌ Failed to start server:', err);
//   }
// };

// start();



// // backend/server.js
// const express = require('express');
// const cors = require('cors');
// const cookieParser = require('cookie-parser');
// const rateLimiter = require('./middleware/rateLimiter');
// const errorHandler = require('./middleware/errorHandler');
// const db = require('./models');

// // Load environment variables
// require('dotenv').config();

// // Initialize Express app
// const app = express();
// const PORT = process.env.PORT || 5000;

// // ========================
// // MIDDLEWARE
// // ========================
// app.use(
//   cors({
//     origin: [process.env.FRONTEND_URL, 'http://localhost:5173'],
//     credentials: true,
//   })
// );

// app.use(cookieParser());
// app.use(express.json({ limit: '10mb' })); // Support large payloads
// app.use(rateLimiter);

// // Attach database models to request object (for use in controllers)
// app.use((req, res, next) => {
//   req.models = db;
//   next();
// });

// // ========================
// // HEALTH CHECK
// // ========================
// app.get('/api/health', (req, res) => {
//   res.json({
//     status: 'OK',
//     timestamp: new Date().toISOString(),
//     env: process.env.NODE_ENV,
//     version: 'v2.2',
//   });
// });

// // ========================
// // ROUTES
// // ========================
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/users', require('./routes/userRoutes'));
// app.use('/api/dashboard', require('./routes/dashboardRoutes'));
// app.use('/api/recommendations', require('./routes/recommendationRoutes'));
// app.use('/api/products', require('./routes/productRoutes'));

// // Financial CRUD routes
// app.use('/api/user/assets', require('./routes/financialRoutes/assetRoutes'));
// app.use('/api/user/liabilities', require('./routes/financialRoutes/liabilityRoutes'));
// app.use('/api/goals', require('./routes/financialRoutes/goalRoutes'));
// app.use('/api/bills', require('./routes/financialRoutes/billRoutes'));
// app.use('/api/expenses', require('./routes/financialRoutes/expenseRoutes'));

// // ========================
// // ERROR HANDLING (Must be last)
// // ========================
// app.use(errorHandler);

// // ========================
// // START SERVER
// // ========================
// const startServer = async () => {
//   try {
//     // Database Connection
//     await db.sequelize.authenticate();
//     console.log('✅ Database connected successfully');

//     // Sync Models
//     await db.sequelize.sync({ alter: true }); // Use { force: true } ONLY in dev to reset
//     console.log('📦 Database synchronized with models');

//     // Seed Initial Data (Dev only)
//     if (process.env.NODE_ENV !== 'production') {
//       const seedProducts = require('./seeds/products.seed');
//       const seedRoles = require('./seeds/roles.seed');

//       await seedProducts();
//       await seedRoles();
//       console.log('🌱 Seeding completed');
//     }

//     // Start background jobs
//     require('./jobs/setupCron');
//     console.log('⏱️  Cron jobs started');

//     // Start Listening
//     app.listen(PORT, () => {
//       console.log(`🚀 Server running at http://localhost:${PORT}`);
//       console.log(`🔗 API Base: http://localhost:${PORT}/api`);
//       console.log(`💡 Health: http://localhost:${PORT}/api/health`);
//     });
//   } catch (err) {
//     console.error('❌ Failed to start server:', err.message);
//     process.exit(1);
//   }
// };

// // Init
// startServer();






// backend/server.js
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const rateLimiter = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');
const db = require('./models');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ===== Middleware =====
app.use(
  cors({
    origin: [process.env.FRONTEND_URL, 'http://localhost:5173'],
    credentials: true, // allow cookies to be sent!
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(rateLimiter);
app.use((req, res, next) => {
  req.models = db;
  next();
});

// ===== Routes =====
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
// ... other routes

// ===== Health Check =====
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', time: new Date().toISOString() });
});

// ===== Error Handling =====
app.use(errorHandler);

// ===== Start Server =====
const startServer = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Database connected successfully');
    await db.sequelize.sync({ alter: true });
    console.log('📦 Models synchronized');

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
  }
};

startServer();