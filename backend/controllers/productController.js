// // // backend/controllers/productController.js
// // const { Product, User } = require('../models');
// // const eligibilityService = require('../services/eligibilityService');

// // exports.getAll = async (req, res) => {
// //   const user = await User.findByPk(req.userId);
// //   const products = await Product.findAll();
// //   const eligible = products.filter(p => eligibilityService.isEligible(user, p));

// //   res.json(eligible);
// // };

// // exports.captureLead = async (req, res) => {
// //   const { productName } = req.body;
// //   const user = await User.findByPk(req.userId);

// //   const lead = await req.models.Lead.create({
// //     userId: user.id,
// //     name: user.basicInfo.name,
// //     email: user.email,
// //     phone: user.basicInfo.phone,
// //     city: user.basicInfo.city,
// //     productName,
// //     locationDiscountApplied: req.body.locationDiscountApplied || false,
// //   });

// //   res.status(201).json({ message: 'Lead captured', leadId: lead.id });
// // };

// backend/controllers/productController.js
const { Product, User } = require('../models');
const eligibilityService = require('../services/eligibilityService');

exports.getAll = async (req, res) => {
  try {
    const products = await Product.findAll();

    let user = null;

    // Only try to fetch user if authenticated
    if (req.userId) {
      user = await User.findByPk(req.userId);
    }

    // If no user (public marketplace), just return all products
    if (!user) {
      return res.json(products);
    }

    // Otherwise, filter eligible ones
    const eligible = products.filter(p => eligibilityService.isEligible(user, p));
    res.json(eligible);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Failed to load products' });
  }
};

exports.captureLead = async (req, res) => {
  try {
    const { productName, locationDiscountApplied = false } = req.body;
    const user = await User.findByPk(req.userId);

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const lead = await req.models.Lead.create({
      userId: user.id,
      name: user.basicInfo.name,
      email: user.email,
      phone: user.basicInfo.phone,
      city: user.basicInfo.city,
      productName,
      locationDiscountApplied,
    });

    res.status(201).json({ message: 'Lead captured', leadId: lead.id });
  } catch (error) {
    console.error('Error capturing lead:', error);
    res.status(500).json({ message: 'Failed to capture lead' });
  }
};

// // backend/controllers/productController.js
// const { Product, User } = require('../models');
// const eligibilityService = require('../services/eligibilityService');

// exports.getAll = async (req, res) => {
//   try {
//     const user = await User.findByPk(req.userId);
//     if (!user) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const products = await Product.findAll();
//     const eligible = products.filter((p) =>
//       eligibilityService.isEligible(user, p)
//     );

//     res.json(eligible);
//   } catch (error) {
//     console.error('Error fetching products:', error);
//     res.status(500).json({ message: 'Failed to load products' });
//   }
// };

// exports.captureLead = async (req, res) => {
//   try {
//     const { productName, locationDiscountApplied = false } = req.body;
//     const user = await User.findByPk(req.userId);

//     if (!user) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const lead = await req.models.Lead.create({
//       userId: user.id,
//       name: user.basicInfo.name,
//       email: user.email,
//       phone: user.basicInfo.phone,
//       city: user.basicInfo.city,
//       productName,
//       locationDiscountApplied,
//     });

//     res
//       .status(201)
//       .json({ message: 'Lead captured successfully', leadId: lead.id });
//   } catch (error) {
//     console.error('Error capturing lead:', error);
//     res.status(500).json({ message: 'Failed to capture lead' });
//   }
// };