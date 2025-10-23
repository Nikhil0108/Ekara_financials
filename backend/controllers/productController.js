// backend/controllers/productController.js
const { Product, User } = require('../models');
const eligibilityService = require('../services/eligibilityService');

exports.getAll = async (req, res) => {
  const user = await User.findByPk(req.userId);
  const products = await Product.findAll();
  const eligible = products.filter(p => eligibilityService.isEligible(user, p));

  res.json(eligible);
};

exports.captureLead = async (req, res) => {
  const { productName } = req.body;
  const user = await User.findByPk(req.userId);

  const lead = await req.models.Lead.create({
    userId: user.id,
    name: user.basicInfo.name,
    email: user.email,
    phone: user.basicInfo.phone,
    city: user.basicInfo.city,
    productName,
    locationDiscountApplied: req.body.locationDiscountApplied || false,
  });

  res.status(201).json({ message: 'Lead captured', leadId: lead.id });
};