// src/services/productService.js
import apiClient from './apiClient';

export const getProducts = async () => {
  const res = await apiClient.get('/products');
  return res.data;
};

export const captureLead = async (productName, appliedDiscount = false) => {
  await apiClient.post('/products/lead', {
    productName,
    locationDiscountApplied: appliedDiscount,
  });
};